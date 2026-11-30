import type { Metadata } from "next";
import Link from "next/link";
import { Card, DataTable, EmptyRow, PageTitle, StatCard, StatusBadge, buttonClass } from "@/components/admin/ui";
import { requireStaff } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Subscriber } from "@/lib/types";
import { cn, formatDateTime } from "@/lib/utils";
import { SubscriberRowActions } from "./RowActions";

export const metadata: Metadata = { title: "Subscribers" };

const PER_PAGE = 50;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();

export default async function SubscribersPage({ searchParams }: PageProps<"/admin/subscribers">) {
  const staff = await requireStaff();
  const supabase = await createServerSupabase();
  const params = await searchParams;

  const status = ["subscribed", "unsubscribed"].find((s) => s === first(params.status));
  const q = (first(params.q) ?? "").trim().toLowerCase().slice(0, 100);
  const page = Math.max(1, Number.parseInt(first(params.page) ?? "1", 10) || 1);

  const countWhere = (value?: string) => {
    let c = supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true });
    if (value) c = c.eq("status", value);
    return c.then((r) => r.count ?? 0);
  };

  let query = supabase
    .from("newsletter_subscribers")
    .select("id,email,status,consent,source,subscribed_at,unsubscribed_at", { count: "exact" });
  if (status) query = query.eq("status", status);
  if (q) query = query.ilike("email", `%${q.replace(/[%_,()]/g, " ")}%`);

  const from = (page - 1) * PER_PAGE;
  const [{ data, count, error }, active, unsubscribed, last30] = await Promise.all([
    query.order("subscribed_at", { ascending: false }).range(from, from + PER_PAGE - 1),
    countWhere("subscribed"),
    countWhere("unsubscribed"),
    supabase
      .from("newsletter_subscribers")
      .select("id", { count: "exact", head: true })
      .eq("status", "subscribed")
      .gte("subscribed_at", daysAgo(30))
      .then((r) => r.count ?? 0),
  ]);
  if (error) throw error;

  const rows = (data ?? []) as Pick<Subscriber, "id" | "email" | "status" | "consent" | "source" | "subscribed_at" | "unsubscribed_at">[];
  const total = count ?? 0;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const isAdmin = staff.role === "admin";

  const hrefWith = (overrides: Record<string, string | undefined>) => {
    const next = new URLSearchParams();
    for (const [key, value] of Object.entries({ status, q: q || undefined, ...overrides })) if (value) next.set(key, value);
    const qs = next.toString();
    return qs ? `/admin/subscribers?${qs}` : "/admin/subscribers";
  };

  return (
    <>
      <PageTitle
        title="Subscribers"
        description="People who asked to receive the newsletters. Every row records the consent they gave and when."
        actions={
          isAdmin ? (
            <a href="/admin/subscribers/export" className={buttonClass("secondary")}>
              Export CSV
            </a>
          ) : undefined
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
        <StatCard label="Active subscribers" value={active} />
        <StatCard label="New in the last 30 days" value={last30} />
        <StatCard label="Unsubscribed" value={unsubscribed} />
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Filter by status" className="flex gap-1">
          {[
            { value: undefined, label: "All" },
            { value: "subscribed", label: "Subscribed" },
            { value: "unsubscribed", label: "Unsubscribed" },
          ].map((tab) => (
            <Link
              key={tab.label}
              href={hrefWith({ status: tab.value, page: undefined })}
              aria-current={status === tab.value ? "page" : undefined}
              className={cn(
                "rounded-[2px] border px-3 py-1.5 text-[0.8125rem] font-medium",
                status === tab.value ? "border-ink bg-ink text-white" : "border-[#cfcfcf] bg-white hover:border-ink",
              )}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
        <form method="get" action="/admin/subscribers" className="flex gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <label htmlFor="q" className="sr-only">
            Search by email
          </label>
          <input id="q" name="q" type="search" defaultValue={q} placeholder="Search by email" className="field-input w-56" />
          <button type="submit" className={buttonClass("secondary")}>
            Search
          </button>
        </form>
      </div>

      <Card padded={false}>
        {rows.length === 0 ? (
          <EmptyRow
            title={q || status ? "No subscribers match" : "No subscribers yet"}
            body={q || status ? "Try a different filter." : "Sign-ups from the website's newsletter forms appear here."}
          />
        ) : (
          <DataTable
            head={
              <>
                <th>Email</th>
                <th>Status</th>
                <th>Consent</th>
                <th>Signed up via</th>
                <th>Subscribed</th>
                <th>Unsubscribed</th>
                {isAdmin && <th className="text-right">Actions</th>}
              </>
            }
          >
            {rows.map((s) => (
              <tr key={s.id}>
                <td className="font-medium">{s.email}</td>
                <td>
                  <StatusBadge status={s.status} />
                </td>
                <td className="text-slate">{s.consent ? "Recorded" : "Missing"}</td>
                <td className="text-slate">{s.source ?? "—"}</td>
                <td className="whitespace-nowrap text-slate">{formatDateTime(s.subscribed_at)}</td>
                <td className="whitespace-nowrap text-slate">{s.unsubscribed_at ? formatDateTime(s.unsubscribed_at) : "—"}</td>
                {isAdmin && (
                  <td className="text-right">
                    <SubscriberRowActions id={s.id} email={s.email} subscribed={s.status === "subscribed"} />
                  </td>
                )}
              </tr>
            ))}
          </DataTable>
        )}
      </Card>

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-4 flex items-center justify-between text-[0.8125rem]">
          {page > 1 ? <Link href={hrefWith({ page: String(page - 1) })} className="font-medium hover:underline">← Previous</Link> : <span />}
          <span className="text-slate">
            Page {page} of {pages} · {total} subscribers
          </span>
          {page < pages ? <Link href={hrefWith({ page: String(page + 1) })} className="font-medium hover:underline">Next →</Link> : <span />}
        </nav>
      )}
    </>
  );
}
