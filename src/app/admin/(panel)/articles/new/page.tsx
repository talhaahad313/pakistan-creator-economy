import { FreshOnNavigate } from "@/components/admin/FreshOnNavigate";
import type { Metadata } from "next";
import { ArticleEditor } from "@/components/admin/ArticleEditor";
import { PageTitle } from "@/components/admin/ui";
import { isAiConfigured } from "@/lib/ai/provider";
import { requireStaff } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "New article" };

// AI drafting runs inside this page's server actions and can take a while.
export const maxDuration = 300;

export default async function NewArticlePage() {
  const staff = await requireStaff();
  const supabase = await createServerSupabase();
  const [categories, sources] = await Promise.all([
    supabase.from("categories").select("id,name,slug").order("sort_order").then((r) => r.data ?? []),
    supabase.from("sources").select("id,name").neq("status", "archived").order("name").then((r) => r.data ?? []),
  ]);

  return (
    <>
      <PageTitle
        title="New article"
        description="Starts as a private draft. It only goes live after an admin approves and publishes it."
        back={{ href: "/admin/articles", label: "Articles" }}
      />
      <FreshOnNavigate>
        <ArticleEditor
        role={staff.role}
        initialStatus={null}
        categories={categories}
        sources={sources}
        notes={[]}
        aiConfigured={isAiConfigured()}
        initial={{
          title: "",
          slug: "",
          excerpt: "",
          content: "",
          featured_image: "",
          featured_image_alt: "",
          featured_image_credit: "",
          content_type: "news",
          category_id: "",
          geography: "global",
          creator_type: "",
          is_featured: false,
          why_it_matters: "",
          key_takeaways: [],
          tags: [],
          source_id: "",
          source_name: "",
          source_url: "",
          source_author: "",
          original_published_at: "",
          discovered_at: "",
          published_at: "",
          ai_assisted: false,
        }}
      />
      </FreshOnNavigate>
    </>
  );
}
