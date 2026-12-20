import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  getVaultMode,
  readSessionToken,
  VAULT_COOKIE_NAME,
} from "@/lib/vault";

export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(VAULT_COOKIE_NAME)?.value;
  const session = readSessionToken(token);
  const mode = getVaultMode();

  return NextResponse.json(
    {
      mode,
      configured: mode !== "unconfigured",
      unlockedIds: session?.ids ?? [],
      expiresAt: session?.exp ?? null,
    },
    {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
      },
    }
  );
}
