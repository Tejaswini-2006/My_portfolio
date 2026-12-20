#!/usr/bin/env node
/**
 * Generate a salted scrypt password hash for VAULT_PASSWORD_HASH
 * or VAULT_DOC_PASSWORDS_JSON.
 *
 * Usage:
 *   npm run vault:hash -- "YourStrongPassword"
 */
import crypto from "node:crypto";

const password = process.argv.slice(2).join(" ");

if (!password || password.length < 6) {
  console.error(
    "Usage: npm run vault:hash -- \"<password-at-least-6-chars>\""
  );
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString("hex");
const derived = crypto.scryptSync(password, salt, 64).toString("hex");
const formatted = `scrypt$${salt}$${derived}`;

console.log("\nGenerated salted scrypt hash (store in .env.local or Vercel Env):");
console.log(formatted);
console.log("\nFor master vault password:");
console.log(`VAULT_PASSWORD_HASH=${formatted}`);
console.log("\nFor session secret (run once):");
console.log(`VAULT_SESSION_SECRET=${crypto.randomBytes(32).toString("hex")}\n`);
