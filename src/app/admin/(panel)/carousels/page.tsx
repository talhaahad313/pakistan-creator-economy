import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Card, DataTable, EmptyRow, Notice, PageTitle, StatusBadge } from "@/components/admin/ui";
import { requireStaff } from "@/lib/auth";
import { templateLabel } from "@/lib/constants";
import { createServerSupabase } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Instagram Carousels" };

export default async function CarouselsPage({ searchParams }: PageProps<"/admin/carousels">) {
  await requireStaff();
  const supabase = await createServerSupabase();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("carousel_projects")
    .select("id,title,template,status,slide_count,updated_at,ai_assisted,article:articles(title)")
    .order("updated_at", { ascending: false })
    .limit(100);
  if (error) throw error;

  const projects = (data ?? []) as unknown as {
    id: string;
    title: string;
    template: string;
    status: string;
    slide_count: number;
    updated_at: string;
    ai_assisted: boolean;
    article: { title: string } | { title: string }[] | null;
  }[];

  return (
    <>
      <PageTitle
        title="Instagram Carousels"
        description="Turn approved articles into 4:5 carousels. Edit the slides, get them approved, export the images and post them by hand."
        actions={
          <ButtonLink href="/admin/carousels/new" variant="brand">
            New carousel
          </ButtonLink>
        }
      />

      {params.deleted && <Notice tone="success" className="mb-4">Carousel deleted.</Notice>}

      <Card padded={false}>
        {projects.length === 0 ? (
          <EmptyRow
            title="No carousels yet"
            body="Pick an approved or published article and build its carousel in a few minutes."
            action={
              <ButtonLink href="/admin/carousels/new" size="sm">
                Create the first carousel
              </ButtonLink>
            }
          />
        ) : (
          <DataTable
            head={
              <>
                <th>Carousel</th>
                <th>Template</th>
                <th>Slides</th>
                <th>Status</th>
                <th>Updated</th>
              </>
            }
          >
            {projects.map((p) => {
              const article = Array.isArray(p.article) ? p.article[0] : p.article;
              return (
                <tr key={p.id}>
                  <td className="max-w-[26rem]">
                    <Link href={`/admin/carousels/${p.id}`} className="font-medium hover:underline">
                      {p.title}
                    </Link>
                    {p.ai_assisted && (
                      <span className="ml-2 align-middle">
                        <StatusBadge status="draft" label="AI-assisted" />
                      </span>
                    )}
                    {article && <span className="block truncate text-xs text-slate">From: {article.title}</span>}
                  </td>
                  <td className="whitespace-nowrap text-slate">{templateLabel(p.template)}</td>
                  <td className="text-slate">{p.slide_count}</td>
                  <td>
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="whitespace-nowrap text-slate">{formatDateTime(p.updated_at)}</td>
                </tr>
              );
            })}
          </DataTable>
        )}
      </Card>
    </>
  );
}
