import { NextResponse } from "next/server";
import { getStaff } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";

/** Quote a CSV cell and neutralise values a spreadsheet would run as a formula. */
function cell(value: unknown): string {
  let text = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

/** CSV export of the subscriber list. Personal data: admins only. */
export async function GET() {
  const staff = await getStaff();
  if (!staff) return new NextResponse("Sign in required.", { status: 401 });
  if (staff.role !== "admin") return new NextResponse("Only an admin can export subscribers.", { status: 403 });

  const supabase = await createServerSupabase();
  const rows: Record<string, unknown>[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from("newsletter_subscribers")
      .select("email,status,consent,source,subscribed_at,unsubscribed_at")
      .order("subscribed_at", { ascending: true })
      .range(from, from + 999);
    if (error) return new NextResponse("Could not read subscribers.", { status: 500 });
    rows.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }

  const columns = ["email", "status", "consent", "source", "subscribed_at", "unsubscribed_at"];
  const csv = [columns.join(","), ...rows.map((row) => columns.map((c) => cell(row[c])).join(","))].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="subscribers-${date}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
