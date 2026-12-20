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

function getMasterPassword(): string | null {
  const raw = process.env.VAULT_PASSWORD;
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function isPasswordConfigured(): boolean {
  return Boolean(getMasterPassword());
}

export function isStorageConfigured(): boolean {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (supabaseUrl && serviceKey) return true;
  const localRoot = path.join(process.cwd(), "private-vault");
  return fs.existsSync(localRoot);
}

export function getVaultMode(): VaultMode {
  if (!isPasswordConfigured()) {
    return "unconfigured";
  }
  if (
    process.env.SUPABASE_URL?.trim() &&
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  ) {
    return "supabase";
  }
  const localRoot = path.join(process.cwd(), "private-vault");
  if (fs.existsSync(localRoot)) {
    return "local";
  }
  return "unconfigured";
}

/**
 * Verifies the submitted password against VAULT_PASSWORD on the server
 * using SHA-256 digests and constant-time comparison.
 */
export function verifyVaultPassword(password: string): boolean {
  const master = getMasterPassword();
  if (!master) return false;
  const submittedDigest = crypto.createHash("sha256").update(password).digest();
  const expectedDigest = crypto.createHash("sha256").update(master).digest();
  return crypto.timingSafeEqual(submittedDigest, expectedDigest);
}

/**
 * Derives an HMAC-SHA256 signing key directly from VAULT_PASSWORD so no
 * separate session secret environment variable is needed. Changing
 * VAULT_PASSWORD automatically invalidates existing session cookies.
 */
function getSigningKey(): Buffer | null {
  const master = getMasterPassword();
  if (!master) return null;
  return crypto
    .createHash("sha256")
    .update(`tr-vault-session-v1:${master}`)
    .digest();
}

function signPayload(payloadB64: string, key: Buffer): string {
  return crypto.createHmac("sha256", key).update(payloadB64).digest("base64url");
}

export function createSessionToken(ids: string[]): string | null {
  const key = getSigningKey();
  if (!key) return null;
  const uniqueIds = Array.from(new Set(ids)).slice(0, MAX_GRANTED_IDS);
  const payload: SessionPayload = {
    ids: uniqueIds,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signPayload(payloadB64, key);
  return `${payloadB64}.${sig}`;
}

export function readSessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const key = getSigningKey();
  if (!key) return null;
  const dot = token.indexOf(".");
  if (dot === -1) return null;
  const payloadB64 = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!payloadB64 || !sig) return null;

  const expectedSig = signPayload(payloadB64, key);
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
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const bucket = process.env.SUPABASE_VAULT_BUCKET?.trim() || "portfolio-vault";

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
