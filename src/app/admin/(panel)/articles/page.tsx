import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Card, DataTable, EmptyRow, Notice, PageTitle, StatusBadge } from "@/components/admin/ui";
import { requireStaff } from "@/lib/auth";
import { ARTICLE_STATUSES, CONTENT_TYPES, contentTypeLabel, geographyLabel } from "@/lib/constants";
import { createServerSupabase } from "@/lib/supabase/server";
import { cn, formatDateTime } from "@/lib/utils";
import { InboxForm } from "./InboxForm";

export const metadata: Metadata = { title: "Articles" };

const PER_PAGE = 25;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const isFuture = (iso: string | null) => Boolean(iso) && new Date(iso!).getTime() > Date.now();

export default async function ArticlesPage({ searchParams }: PageProps<"/admin/articles">) {
  await requireStaff();
  const supabase = await createServerSupabase();
  const params = await searchParams;

  const status = ARTICLE_STATUSES.find((s) => s.value === first(params.status))?.value;
  const type = CONTENT_TYPES.find((t) => t.value === first(params.type))?.value;
  const q = (first(params.q) ?? "").trim().slice(0, 100);
  const page = Math.max(1, Number.parseInt(first(params.page) ?? "1", 10) || 1);

  let query = supabase
    .from("articles")
    .select("id,title,slug,status,content_type,geography,published_at,updated_at,is_featured,is_demo,ai_assisted", {
      count: "exact",
    });
  if (status) query = query.eq("status", status);
  if (type) query = query.eq("content_type", type);
  // Strip characters that have meaning in PostgREST filters before searching.
  if (q) query = query.ilike("title", `%${q.replace(/[%_,()]/g, " ")}%`);

  const from = (page - 1) * PER_PAGE;
  const [{ data: articles, count, error }, statusCounts] = await Promise.all([
    query.order("updated_at", { ascending: false }).range(from, from + PER_PAGE - 1),
    Promise.all(
      ARTICLE_STATUSES.map(async (s) => {
        const { count: n } = await supabase
          .from("articles")
          .select("id", { count: "exact", head: true })
          .eq("status", s.value);
        return [s.value, n ?? 0] as const;
      }),
    ).then((entries) => Object.fromEntries(entries) as Record<string, number>),
  ]);
  if (error) throw error;

  const total = count ?? 0;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const allCount = Object.values(statusCounts).reduce((a, b) => a + b, 0);

  const hrefWith = (overrides: Record<string, string | undefined>) => {
    const next = new URLSearchParams();
    const merged = { status, type, q: q || undefined, ...overrides };
    for (const [key, value] of Object.entries(merged)) if (value) next.set(key, value);
    const qs = next.toString();
    return qs ? `/admin/articles?${qs}` : "/admin/articles";
  };

  return (
    <>
      <PageTitle
        title="Articles"
        description="Everything from first lead to published story. Nothing reaches the site without an admin's approval."
        actions={
          <ButtonLink href="/admin/articles/new" variant="brand">
            New article
          </ButtonLink>
        }
      />

      {first(params.deleted) && (
        <Notice tone="success" className="mb-4">
          Article deleted.
        </Notice>
      )}

      <nav aria-label="Filter by status" className="mb-4 flex gap-1 overflow-x-auto border-b border-rule">
        {[{ value: undefined as string | undefined, label: "All", n: allCount }, ...ARTICLE_STATUSES.map((s) => ({ value: s.value as string | undefined, label: s.label, n: statusCounts[s.value] ?? 0 }))].map(
          (tab) => (
            <Link
              key={tab.label}
              href={hrefWith({ status: tab.value, page: undefined })}
              aria-current={status === tab.value ? "page" : undefined}
              className={cn(
                "-mb-px whitespace-nowrap border-b-2 px-3 py-2 text-[0.8125rem] font-medium",
                status === tab.value ? "border-brand text-ink" : "border-transparent text-slate hover:text-ink",
              )}
            >
              {tab.label} <span className="text-xs text-stone">{tab.n}</span>
            </Link>
          ),
        )}
      </nav>

      <div className="mb-4 grid gap-3 lg:grid-cols-[1fr_auto]">
        <form method="get" action="/admin/articles" className="flex flex-wrap gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <label htmlFor="q" className="sr-only">
            Search headlines
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Search headlines"
            className="field-input max-w-xs"
          />
          <label htmlFor="type" className="sr-only">
            Content type
          </label>
          <select id="type" name="type" defaultValue={type ?? ""} className="field-input w-auto">
            <option value="">All types</option>
            {CONTENT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <button type="submit" className="h-[2.375rem] rounded-[2px] border border-[#cfcfcf] bg-white px-3.5 text-[0.8125rem] font-semibold hover:border-ink">
            Filter
          </button>
          {(q || type) && (
            <Link href={hrefWith({ q: undefined, type: undefined })} className="self-center text-xs text-slate hover:text-ink">
              Clear
            </Link>
          )}
        </form>
      </div>

      <Card padded={false}>
        {articles && articles.length > 0 ? (
          <DataTable
            head={
              <>
                <th>Headline</th>
                <th>Status</th>
                <th>Type</th>
                <th>Region</th>
                <th>Updated</th>
                <th className="text-right">Actions</th>
              </>
            }
          >
            {articles.map((a) => {
              const scheduled = a.status === "published" && isFuture(a.published_at);
              return (
                <tr key={a.id}>
                  <td className="max-w-[26rem]">
                    <Link href={`/admin/articles/${a.id}`} className="font-medium hover:underline">
                      {a.title}
                    </Link>
                    <span className="ml-2 inline-flex gap-1 align-middle">
                      {a.is_featured && <StatusBadge status="approved" label="Featured" />}
                      {a.is_demo && <StatusBadge status="draft" label="Demo" />}
                      {a.ai_assisted && <StatusBadge status="draft" label="AI-assisted" />}
                    </span>
                  </td>
                  <td>
                    {scheduled ? (
                      <StatusBadge status="scheduled" label="Scheduled" />
                    ) : (
                      <StatusBadge status={a.status} label={ARTICLE_STATUSES.find((s) => s.value === a.status)?.label} />
                    )}
                  </td>
                  <td className="whitespace-nowrap text-slate">{contentTypeLabel(a.content_type)}</td>
                  <td className="whitespace-nowrap text-slate">{geographyLabel(a.geography)}</td>
                  <td className="whitespace-nowrap text-slate">{formatDateTime(a.updated_at)}</td>
                  <td className="whitespace-nowrap text-right">
                    <Link href={`/admin/articles/${a.id}`} className="font-medium hover:underline">
                      Edit
                    </Link>
                    <span className="mx-2 text-rule">|</span>
                    <Link href={`/admin/articles/${a.id}/preview`} className="text-slate hover:text-ink">
                      Preview
                    </Link>
                  </td>
                </tr>
              );
            })}
          </DataTable>
        ) : (
          <EmptyRow
            title={q || type || status ? "No articles match" : "No articles yet"}
            body={
              q || type || status
                ? "Try a different status, type or search."
                : "Write your first article, or capture a lead in the Inbox below."
            }
            action={
              <ButtonLink href="/admin/articles/new" size="sm">
                New article
              </ButtonLink>
            }
          />
        )}
      </Card>

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-4 flex items-center justify-between text-[0.8125rem]">
          {page > 1 ? (
            <Link href={hrefWith({ page: String(page - 1) })} className="font-medium hover:underline">
              ← Previous
            </Link>
          ) : (
            <span />
          )}
          <span className="text-slate">
            Page {page} of {pages} · {total} articles
          </span>
          {page < pages ? (
            <Link href={hrefWith({ page: String(page + 1) })} className="font-medium hover:underline">
              Next →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}

      <Card
        title="Quick add to Inbox"
        description="Capture a lead now and write it up later. Inbox items are private."
        className="mt-6"
      >
        <InboxForm />
      </Card>
    </>
  );
}
