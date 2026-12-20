import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { certificates } from "@/data/certificates";
import { documents } from "@/data/documents";
import type { VaultMode } from "@/types/portfolio";

export const VAULT_COOKIE_NAME = "tr_vault_session";
const SESSION_TTL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_GRANTED_IDS = 50;

export interface VaultEntry {
  id: string;
  title: string;
  storagePath: string;
  mimeType: string;
  fileType: "pdf" | "image" | "docx" | "pptx";
  protected: boolean;
}

interface SessionPayload {
  ids: string[];
  exp: number;
}

// Simple in-memory brute-force throttle (per serverless instance)
const attemptsMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const RATE_LIMIT_MAX = 8;

export function checkRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = attemptsMap.get(key);
  if (!existing || existing.resetAt <= now) {
    attemptsMap.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function resetRateLimit(key: string): void {
  attemptsMap.delete(key);
}

export function getVaultEntry(id: string): VaultEntry | null {
  const cert = certificates.find((c) => c.id === id);
  if (cert) {
    return {
      id: cert.id,
      title: cert.title,
      storagePath: cert.storagePath,
      mimeType: cert.mimeType,
      fileType: cert.fileType,
      protected: cert.protected,
    };
  }
  const doc = documents.find((d) => d.id === id && d.storagePath && !d.isPlaceholder);
  if (doc && doc.storagePath) {
    return {
      id: doc.id,
      title: doc.title,
      storagePath: doc.storagePath,
      mimeType: doc.mimeType,
      fileType: doc.fileType,
      protected: doc.protected,
    };
  }
  return null;
}

function getPerDocPasswordHashes(): Record<string, string> {
  const raw = process.env.VAULT_DOC_PASSWORDS_JSON;
  if (!raw || raw.trim() === "" || raw.trim() === "{}") return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, string>;
    }
    return {};
  } catch {
    return {};
  }
}

export function getExpectedHashForId(id: string): string | null {
  const perDoc = getPerDocPasswordHashes();
  if (typeof perDoc[id] === "string" && perDoc[id].startsWith("scrypt$")) {
    return perDoc[id];
  }
  const master = process.env.VAULT_PASSWORD_HASH;
  if (master && master.startsWith("scrypt$")) {
    return master;
  }
  return null;
}

export function isPasswordConfigured(id?: string): boolean {
  if (id) return Boolean(getExpectedHashForId(id));
  const master = process.env.VAULT_PASSWORD_HASH;
  if (master && master.startsWith("scrypt$")) return true;
  return Object.keys(getPerDocPasswordHashes()).length > 0;
}

export function getVaultMode(): VaultMode {
  if (!isPasswordConfigured() || !getSessionSecret()) {
    return "unconfigured";
  }
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return "supabase";
  }
  const localRoot = path.join(process.cwd(), "private-vault");
  if (fs.existsSync(localRoot)) {
    return "local";
  }
  return "unconfigured";
}

function getSessionSecret(): string | null {
  const secret = process.env.VAULT_SESSION_SECRET;
  if (!secret || secret.length < 16) return null;
  return secret;
}

/**
 * Verifies a plaintext password against a stored `scrypt$<saltHex>$<hashHex>` hash
 * using constant-time comparison.
 */
export function verifyScryptPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, saltHex, hashHex] = parts;
  if (!saltHex || !hashHex) return false;
  try {
    const expected = Buffer.from(hashHex, "hex");
    const actual = crypto.scryptSync(password, saltHex, expected.length);
    if (expected.length !== actual.length) return false;
    return crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export function hasCustomDocPassword(id: string): boolean {
  const perDoc = getPerDocPasswordHashes();
  return typeof perDoc[id] === "string" && perDoc[id].startsWith("scrypt$");
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payloadB64).digest("base64url");
}

export function createSessionToken(ids: string[]): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;
  const uniqueIds = Array.from(new Set(ids)).slice(0, MAX_GRANTED_IDS);
  const payload: SessionPayload = {
    ids: uniqueIds,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signPayload(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

export function readSessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const secret = getSessionSecret();
  if (!secret) return null;
  const dot = token.indexOf(".");
  if (dot === -1) return null;
  const payloadB64 = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!payloadB64 || !sig) return null;

  const expectedSig = signPayload(payloadB64, secret);
  try {
    const a = Buffer.from(sig, "utf8");
    const b = Buffer.from(expectedSig, "utf8");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!Array.isArray(parsed.ids) || typeof parsed.exp !== "number") return null;
    if (parsed.exp <= Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function resolveLocalVaultPath(storagePath: string): string | null {
  const vaultRoot = path.resolve(process.cwd(), "private-vault");
  const resolved = path.resolve(vaultRoot, storagePath);
  if (!resolved.startsWith(vaultRoot + path.sep)) {
    return null;
  }
  return resolved;
}

export async function createSupabaseSignedUrl(
  storagePath: string,
  downloadFilename?: string
): Promise<{ url: string | null; error: string | null }> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket = process.env.SUPABASE_VAULT_BUCKET || "portfolio-vault";

  if (!supabaseUrl || !serviceKey) {
    return { url: null, error: "Supabase credentials not configured." };
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(storagePath, 120, {
      download: downloadFilename || false,
    });

  if (error || !data?.signedUrl) {
    return { url: null, error: error?.message || "Failed to generate signed URL." };
  }

  return { url: data.signedUrl, error: null };
}

export function getSafeDownloadName(entry: VaultEntry): string {
  const ext = path.extname(entry.storagePath) || (entry.fileType === "pdf" ? ".pdf" : "");
  const slug = entry.id.replace(/[^a-zA-Z0-9_-]/g, "_");
  return `${slug}${ext}`;
}
