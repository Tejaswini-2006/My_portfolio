import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import {
  checkRateLimit,
  createSessionToken,
  getExpectedHashForId,
  getVaultEntry,
  getVaultMode,
  hasCustomDocPassword,
  readSessionToken,
  resetRateLimit,
  VAULT_COOKIE_NAME,
  verifyScryptPassword,
} from "@/lib/vault";

export const dynamic = "force-dynamic";

const unlockSchema = z.object({
  id: z.string().min(1).max(120),
  password: z.string().min(1).max(200),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = unlockSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid password." },
      { status: 400 }
    );
  }

  const { id, password } = parsed.data;
  const entry = getVaultEntry(id);
  if (!entry) {
    return NextResponse.json({ error: "Document not found." }, { status: 404 });
  }

  const mode = getVaultMode();
  if (mode === "unconfigured") {
    return NextResponse.json(
      {
        error:
          "Vault password is not configured on the server yet. Set VAULT_PASSWORD_HASH and VAULT_SESSION_SECRET in .env.local (or Vercel Environment Variables).",
      },
      { status: 503 }
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rateKey = `${ip}:${id}`;
  const limit = checkRateLimit(rateKey);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed attempts. Please wait ${limit.retryAfterSec}s before trying again.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const expectedHash = getExpectedHashForId(id);
  if (!expectedHash) {
    return NextResponse.json(
      { error: "No password configured for this document." },
      { status: 503 }
    );
  }

  const valid = verifyScryptPassword(password, expectedHash);
  if (!valid) {
    return NextResponse.json(
      { error: "Incorrect password. Access denied." },
      { status: 401 }
    );
  }

  resetRateLimit(rateKey);

  // Merge newly unlocked ID into the signed HttpOnly cookie.
  // If using master password (no per-doc override), we still explicitly grant the requested doc ID
  // so every protected item verifies cleanly server-side.
  const cookieStore = await cookies();
  const existingSession = readSessionToken(cookieStore.get(VAULT_COOKIE_NAME)?.value);
  const nextIds = new Set<string>(existingSession?.ids ?? []);
  nextIds.add(id);

  // For better UX when using a shared master password, keep track of unlocked IDs explicitly.
  const token = createSessionToken(Array.from(nextIds));
  if (!token) {
    return NextResponse.json(
      { error: "Server session secret is not configured." },
      { status: 503 }
    );
  }

  const response = NextResponse.json(
    {
      unlocked: true,
      id: entry.id,
      title: entry.title,
      customPassword: hasCustomDocPassword(id),
      fileUrl: `/api/vault/file/${encodeURIComponent(entry.id)}`,
      downloadUrl: `/api/vault/file/${encodeURIComponent(entry.id)}?download=1`,
      unlockedIds: Array.from(nextIds),
    },
    {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
      },
    }
  );

  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url.startsWith("https://");

  response.cookies.set({
    name: VAULT_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "strict",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 10, // 10 minutes
  });

  return response;
}
