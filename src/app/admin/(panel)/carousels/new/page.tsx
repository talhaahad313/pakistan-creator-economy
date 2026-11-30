import { FreshOnNavigate } from "@/components/admin/FreshOnNavigate";
import type { Metadata } from "next";
import { Card, PageTitle } from "@/components/admin/ui";
import { isAiConfigured } from "@/lib/ai/provider";
import { requireStaff } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";
import { NewCarouselForm } from "./NewCarouselForm";

export const metadata: Metadata = { title: "New carousel" };

// The AI outline is generated inside this page's server action.
export const maxDuration = 300;

export default async function NewCarouselPage({ searchParams }: PageProps<"/admin/carousels/new">) {
  await requireStaff();
  const supabase = await createServerSupabase();
  const params = await searchParams;

  const { data } = await supabase
    .from("articles")
    .select("id,title,status,content_type,published_at,updated_at")
    .in("status", ["approved", "published"])
    .order("updated_at", { ascending: false })
    .limit(100);

  return (
    <>
      <PageTitle
        title="New carousel"
        description="Choose an approved or published article, a format and the number of slides. You can change everything afterwards."
        back={{ href: "/admin/carousels", label: "Instagram Carousels" }}
      />
      <Card className="max-w-2xl">
        <FreshOnNavigate>
        <NewCarouselForm
          articles={data ?? []}
          aiConfigured={isAiConfigured()}
          preselected={typeof params.article === "string" ? params.article : ""}
        />
      </FreshOnNavigate>
      </Card>
    </>
  );
}
