import { NextResponse } from "next/server";
import { VAULT_COOKIE_NAME } from "@/lib/vault";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url.startsWith("https://");
  const response = NextResponse.json({ locked: true });
  response.cookies.set({
    name: VAULT_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "strict",
    secure: isHttps,
    path: "/",
    maxAge: 0,
  });
  return response;
}
