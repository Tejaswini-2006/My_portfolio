#!/usr/bin/env node
/**
 * Sync local `private-vault/` files to a PRIVATE Supabase Storage bucket.
 *
 * Prerequisites:
 *   1. Create a private bucket (e.g., `portfolio-vault`) in Supabase Storage.
 *   2. Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, and SUPABASE_VAULT_BUCKET
 *      in `.env.local` (or shell env).
 *   3. Run: npm run vault:sync
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".pdf") return "application/pdf";
  if (ext === ".png") return "image/png";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  return "application/octet-stream";
}

function walkDir(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(full));
    } else if (entry.name !== "README.md" && !entry.name.startsWith(".")) {
      results.push(full);
    }
  }
  return results;
}

loadEnvLocal();

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const bucket = process.env.SUPABASE_VAULT_BUCKET || "portfolio-vault";

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment or .env.local."
  );
  process.exit(1);
}

const vaultRoot = path.join(process.cwd(), "private-vault");
if (!fs.existsSync(vaultRoot)) {
  console.error("private-vault/ directory not found.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const files = walkDir(vaultRoot);
console.log(`Uploading ${files.length} files to private bucket "${bucket}"...`);

for (const file of files) {
  const relPath = path.relative(vaultRoot, file).split(path.sep).join("/");
  const bytes = fs.readFileSync(file);
  const { error } = await supabase.storage.from(bucket).upload(relPath, bytes, {
    contentType: getMimeType(file),
    upsert: true,
  });

  if (error) {
    console.error(`FAILED: ${relPath} -> ${error.message}`);
  } else {
    console.log(`UPLOADED: ${relPath}`);
  }
}

console.log("Sync complete.");
