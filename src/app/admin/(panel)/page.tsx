import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Card, EmptyRow, Notice, PageTitle, StatCard, StatusBadge } from "@/components/admin/ui";
import { requireStaff } from "@/lib/auth";
import { contentTypeLabel } from "@/lib/constants";
import { getAiConfig, getEmailConfig } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";
import type { ActivityEntry } from "@/lib/types";
import { formatDateTime, formatShortDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

const ACTION_LABELS: Record<string, string> = {
  created: "created",
  updated: "edited",
  submitted: "submitted for review",
  approved: "approved",
  rejected: "rejected",
  published: "published",
  scheduled: "scheduled",
  unpublished: "unpublished",
  archived: "archived",
  deleted: "deleted",
  sent: "sent",
  test_sent: "sent a test of",
  exported: "exported",
};

export default async function DashboardPage({ searchParams }: PageProps<"/admin">) {
  const staff = await requireStaff();
  const supabase = await createServerSupabase();
  const { reason } = await searchParams;

  const count = (table: string, filter?: [string, string]) => {
    let q = supabase.from(table).select("id", { count: "exact", head: true });
    if (filter) q = q.eq(filter[0], filter[1]);
    return q.then((r) => r.count ?? 0);
  };

  const [published, drafts, inReview, subscribers, editions, carouselDrafts, recent, activity] =
    await Promise.all([
      count("articles", ["status", "published"]),
      count("articles", ["status", "draft"]),
      count("articles", ["status", "in_review"]),
      count("newsletter_subscribers", ["status", "subscribed"]),
      count("newsletter_editions"),
      count("carousel_projects", ["status", "draft"]),
      supabase
        .from("articles")
        .select("id,title,slug,content_type,published_at")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(6)
        .then((r) => r.data ?? []),
      supabase
        .from("activity_log")
        .select("id,actor_email,action,entity_type,entity_id,entity_title,created_at")
        .order("created_at", { ascending: false })
        .limit(12)
        .then((r) => (r.data ?? []) as ActivityEntry[]),
    ]);

  const email = getEmailConfig();
  const ai = getAiConfig();

  return (
    <>
      <PageTitle
        title="Dashboard"
        description={`Signed in as ${staff.full_name || staff.email}.`}
        actions={
          <ButtonLink href="/admin/articles/new" variant="brand">
            New article
          </ButtonLink>
        }
      />

      {reason === "admin_only" && (
        <Notice tone="warning" className="mb-4">
          That page is only available to admins.
        </Notice>
      )}

      {inReview > 0 && staff.role === "admin" && (
        <Notice tone="info" className="mb-4">
          {inReview} {inReview === 1 ? "article is" : "articles are"} waiting for your approval.{" "}
          <Link href="/admin/articles?status=in_review" className="font-semibold underline">
            Review now
          </Link>
        </Notice>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Published" value={published} href="/admin/articles?status=published" />
        <StatCard label="Drafts" value={drafts} href="/admin/articles?status=draft" />
        <StatCard label="Awaiting approval" value={inReview} href="/admin/articles?status=in_review" />
        <StatCard label="Subscribers" value={subscribers} href="/admin/subscribers" />
        <StatCard label="Newsletter editions" value={editions} href="/admin/newsletter" />
        <StatCard label="Carousel drafts" value={carouselDrafts} href="/admin/carousels" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card
          title="Recently published"
          padded={false}
          actions={
            <Link href="/admin/articles?status=published" className="text-xs font-medium text-slate hover:text-ink">
              View all
            </Link>
          }
        >
          {recent.length === 0 ? (
            <EmptyRow
              title="Nothing published yet"
              body="Published articles appear here and on the public site."
              action={
                <ButtonLink href="/admin/articles/new" size="sm">
                  Write the first article
                </ButtonLink>
              }
            />
          ) : (
            <ul>
              {recent.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-4 border-b border-rule px-4 py-3 last:border-b-0">
                  <div className="min-w-0">
                    <Link href={`/admin/articles/${a.id}`} className="block truncate text-[0.8125rem] font-medium hover:underline">
                      {a.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate">
                      {contentTypeLabel(a.content_type)} · {formatShortDate(a.published_at)}
                    </p>
                  </div>
                  <Link href={`/articles/${a.slug}`} target="_blank" className="shrink-0 text-xs text-slate hover:text-ink">
                    View ↗
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Recent editorial activity" padded={false}>
          {activity.length === 0 ? (
            <EmptyRow title="No activity yet" body="Edits, approvals and sends are recorded here." />
          ) : (
            <ul>
              {activity.map((entry) => (
                <li key={entry.id} className="border-b border-rule px-4 py-2.5 text-[0.8125rem] last:border-b-0">
                  <span className="font-medium">{entry.actor_email?.split("@")[0] ?? "Someone"}</span>{" "}
                  {ACTION_LABELS[entry.action] ?? entry.action} {entry.entity_type.replace(/_/g, " ")}
                  {entry.entity_title && (
                    <>
                      {" "}
                      <span className="font-medium">“{entry.entity_title}”</span>
                    </>
                  )}
                  <span className="block text-xs text-slate">{formatDateTime(entry.created_at)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card title="Integrations" className="mt-6" actions={<Link href="/admin/settings" className="text-xs font-medium text-slate hover:text-ink">Settings</Link>}>
        <ul className="grid gap-3 text-[0.8125rem] sm:grid-cols-3">
          <li className="flex items-center justify-between gap-3 border border-rule px-3 py-2.5">
            <span>Database</span>
            <StatusBadge status="active" label="Connected" />
          </li>
          <li className="flex items-center justify-between gap-3 border border-rule px-3 py-2.5">
            <span>Email sending</span>
            {email.configured ? <StatusBadge status="active" label="Ready" /> : <StatusBadge status="paused" label="Not configured" />}
          </li>
          <li className="flex items-center justify-between gap-3 border border-rule px-3 py-2.5">
            <span>AI assistant</span>
            {ai.configured ? <StatusBadge status="active" label="Ready" /> : <StatusBadge status="paused" label="Not configured" />}
          </li>
        </ul>
      </Card>
    </>
  );
}
