import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Card, DataTable, EmptyRow, Notice, PageTitle, StatusBadge } from "@/components/admin/ui";
import { requireStaff } from "@/lib/auth";
import { SOURCE_STATUSES, geographyLabel, sourceTypeLabel } from "@/lib/constants";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Source } from "@/lib/types";
import { displayHost } from "@/lib/utils";

export const metadata: Metadata = { title: "Sources" };

export default async function SourcesPage({ searchParams }: PageProps<"/admin/sources">) {
  await requireStaff();
  const supabase = await createServerSupabase();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("sources")
    .select("*")
    .order("status")
    .order("priority")
    .order("name");
  if (error) throw error;
  const sources = (data ?? []) as Source[];
  // "high" < "low" < "medium" alphabetically, so sort priority by hand.
  const rank = { high: 0, medium: 1, low: 2 } as const;
  sources.sort((a, b) => a.status.localeCompare(b.status) || rank[a.priority] - rank[b.priority] || a.name.localeCompare(b.name));

  return (
    <>
      <PageTitle
        title="Sources"
        description="The publications, channels and newsletters we follow. Sources are added by hand for now; RSS links are stored so automatic monitoring can be added later."
        actions={
          <ButtonLink href="/admin/sources/new" variant="brand">
            Add source
          </ButtonLink>
        }
      />

      {params.saved && <Notice tone="success" className="mb-4">Source added.</Notice>}
      {params.deleted && <Notice tone="success" className="mb-4">Source deleted.</Notice>}

      <Card padded={false}>
        {sources.length === 0 ? (
          <EmptyRow
            title="No sources yet"
            body="Add the publications and channels your team reads so every article can credit where it came from."
            action={
              <ButtonLink href="/admin/sources/new" size="sm">
                Add the first source
              </ButtonLink>
            }
          />
        ) : (
          <DataTable
            head={
              <>
                <th>Source</th>
                <th>Type</th>
                <th>Region</th>
                <th>Topics</th>
                <th>Priority</th>
                <th>Monitoring</th>
                <th>RSS</th>
              </>
            }
          >
            {sources.map((s) => (
              <tr key={s.id}>
                <td className="max-w-[18rem]">
                  <Link href={`/admin/sources/${s.id}`} className="font-medium hover:underline">
                    {s.name}
                  </Link>
                  {s.website_url && (
                    <a href={s.website_url} target="_blank" rel="noopener noreferrer" className="block text-xs text-slate hover:text-ink">
                      {displayHost(s.website_url)} ↗
                    </a>
                  )}
                </td>
                <td className="whitespace-nowrap text-slate">{sourceTypeLabel(s.source_type)}</td>
                <td className="whitespace-nowrap text-slate">{geographyLabel(s.geography) || "—"}</td>
                <td className="max-w-[14rem] text-slate">{s.topics.length ? s.topics.join(", ") : "—"}</td>
                <td>
                  <StatusBadge status={s.priority} />
                </td>
                <td>
                  <StatusBadge status={s.status} label={SOURCE_STATUSES.find((x) => x.value === s.status)?.label} />
                </td>
                <td className="text-slate">{s.rss_url ? "Yes" : "—"}</td>
              </tr>
            ))}
          </DataTable>
        )}
      </Card>
    </>
  );
}
