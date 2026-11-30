import type { Metadata } from "next";
import Link from "next/link";
import { Card, DataTable, EmptyRow, Notice, PageTitle, StatusBadge, buttonClass } from "@/components/admin/ui";
import { requireStaff } from "@/lib/auth";
import { EDITION_STATUSES, NEWSLETTER_TYPES, newsletterTypeLabel } from "@/lib/constants";
import { emailStatus } from "@/lib/email/send";
import { createServerSupabase } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/utils";
import { createEditionAction } from "./actions";

export const metadata: Metadata = { title: "Newsletter" };

export default async function NewsletterPage({ searchParams }: PageProps<"/admin/newsletter">) {
  await requireStaff();
  const supabase = await createServerSupabase();
  const params = await searchParams;

  const [{ data: editions, error }, { count: subscribers }] = await Promise.all([
    supabase
      .from("newsletter_editions")
      .select("id,title,newsletter_type,status,sent_at,updated_at,recipients_count,delivered_count,failed_count,is_demo")
      .order("created_at", { ascending: false })
      .limit(100),
    supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true }).eq("status", "subscribed"),
  ]);
  if (error) throw error;

  const email = emailStatus();

  return (
    <>
      <PageTitle
        title="Newsletter"
        description={`${subscribers ?? 0} active ${subscribers === 1 ? "subscriber" : "subscribers"}. Build an edition, preview it, get it approved, then send.`}
      />

      {params.deleted && <Notice tone="success" className="mb-4">Edition deleted.</Notice>}

      {!email.configured && (
        <Notice tone="warning" title="Sending is unavailable" className="mb-4">
          Email is not configured (missing {email.missing.join(", ")}). You can still write, preview and approve
          editions. Add the keys in Vercel or <code>.env.local</code> to enable test and final sends.
        </Notice>
      )}

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        {NEWSLETTER_TYPES.map((type) => (
          <form key={type.value} action={createEditionAction} className="flex flex-col justify-between border border-rule bg-white p-4">
            <input type="hidden" name="type" value={type.value} />
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-brand">{type.cadence}</p>
              <h2 className="mt-1 font-display text-xl font-semibold">{type.label}</h2>
              <p className="mt-1 text-[0.8125rem] text-slate">{type.description}</p>
            </div>
            <button type="submit" className={`${buttonClass("primary")} mt-4 self-start`}>
              New edition
            </button>
          </form>
        ))}
      </div>

      <Card title="Editions" padded={false}>
        {!editions || editions.length === 0 ? (
          <EmptyRow title="No editions yet" body="Create your first edition above. It starts as a private draft." />
        ) : (
          <DataTable
            head={
              <>
                <th>Edition</th>
                <th>Format</th>
                <th>Status</th>
                <th>Delivery</th>
                <th>Last change</th>
              </>
            }
          >
            {editions.map((e) => (
              <tr key={e.id}>
                <td className="max-w-[24rem]">
                  <Link href={`/admin/newsletter/${e.id}`} className="font-medium hover:underline">
                    {e.title}
                  </Link>
                  {e.is_demo && (
                    <span className="ml-2 align-middle">
                      <StatusBadge status="draft" label="Demo" />
                    </span>
                  )}
                </td>
                <td className="whitespace-nowrap text-slate">{newsletterTypeLabel(e.newsletter_type)}</td>
                <td>
                  <StatusBadge status={e.status} label={EDITION_STATUSES.find((s) => s.value === e.status)?.label} />
                </td>
                <td className="whitespace-nowrap text-slate">
                  {e.status === "sent" || e.status === "failed" || e.status === "sending"
                    ? `${e.delivered_count} of ${e.recipients_count} delivered${e.failed_count ? `, ${e.failed_count} failed` : ""}`
                    : "—"}
                </td>
                <td className="whitespace-nowrap text-slate">{formatDateTime(e.sent_at ?? e.updated_at)}</td>
              </tr>
            ))}
          </DataTable>
        )}
      </Card>
    </>
  );
}
