import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getPublicClient } from "@/lib/supabase/public";

/**
 * One-click unsubscribe endpoint (RFC 8058). Mail apps such as Gmail and Apple
 * Mail call this with a POST when the reader presses their built-in
 * "Unsubscribe" button; every newsletter email advertises it in its
 * List-Unsubscribe header. The human-facing page is /unsubscribe.
 */
export async function POST(request: NextRequest) {
  const token = z.uuid().safeParse(request.nextUrl.searchParams.get("token"));
  if (!token.success) return NextResponse.json({ ok: false }, { status: 400 });

  const supabase = getPublicClient();
  if (!supabase) return NextResponse.json({ ok: false }, { status: 503 });

  const { error } = await supabase.rpc("unsubscribe_newsletter", { p_token: token.data });
  if (error) {
    console.error("[unsubscribe] failed:", error.message);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  // Same answer whether or not the token matched, so tokens cannot be probed.
  return NextResponse.json({ ok: true });
}
