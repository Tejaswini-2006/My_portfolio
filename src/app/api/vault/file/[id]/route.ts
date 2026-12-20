import fs from "node:fs";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  createSupabaseSignedUrl,
  getSafeDownloadName,
  getVaultEntry,
  getVaultMode,
  readSessionToken,
  resolveLocalVaultPath,
  VAULT_COOKIE_NAME,
} from "@/lib/vault";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const entry = getVaultEntry(id);
  if (!entry) {
    return NextResponse.json({ error: "Document not found." }, { status: 404 });
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(VAULT_COOKIE_NAME)?.value;
  const session = readSessionToken(token);

  if (!session || !session.ids.includes(entry.id)) {
    return NextResponse.json(
      { error: "Unauthorized. Please unlock this document first." },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const { searchParams } = new URL(request.url);
  const wantDownload = searchParams.get("download") === "1";
  const downloadName = getSafeDownloadName(entry);
  const mode = getVaultMode();

  if (mode === "supabase") {
    const { url, error } = await createSupabaseSignedUrl(
      entry.storagePath,
      wantDownload ? downloadName : undefined
    );
    if (!url) {
      return NextResponse.json(
        { error: error || "Unable to fetch protected document." },
        { status: 500 }
      );
    }
    return NextResponse.redirect(url, {
      status: 302,
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
      },
    });
  }

  // Local private-vault/ streaming mode (strictly allowlisted + boundary-checked)
  const localPath = resolveLocalVaultPath(entry.storagePath);
  if (!localPath || !fs.existsSync(localPath)) {
    return NextResponse.json(
      {
        error:
          "Protected file is not present in private-vault/. For Vercel deployments, upload files to a private Supabase Storage bucket.",
      },
      { status: 404 }
    );
  }

  const fileBytes = fs.readFileSync(localPath);
  const disposition = wantDownload ? "attachment" : "inline";

  return new NextResponse(new Uint8Array(fileBytes), {
    status: 200,
    headers: {
      "Content-Type": entry.mimeType,
      "Content-Length": String(fileBytes.byteLength),
      "Content-Disposition": `${disposition}; filename="${downloadName}"`,
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
