import { FreshOnNavigate } from "@/components/admin/FreshOnNavigate";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { EditionBuilder } from "@/components/admin/EditionBuilder";
import { PageTitle } from "@/components/admin/ui";
import { isAiConfigured } from "@/lib/ai/provider";
import { requireStaff } from "@/lib/auth";
import { newsletterTypeLabel } from "@/lib/constants";
import { emailStatus } from "@/lib/email/send";
import { siteUrl } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Edition } from "@/lib/types";

export const metadata: Metadata = { title: "Edition" };

// Sending and AI suggestions run inside this page's server actions.
export const maxDuration = 300;

export default async function EditionPage({ params }: PageProps<"/admin/newsletter/[id]">) {
  const staff = await requireStaff();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();

  const supabase = await createServerSupabase();
  const [{ data }, articles, { count: subscribers }] = await Promise.all([
    supabase.from("newsletter_editions").select("*").eq("id", id).maybeSingle(),
    supabase
      .from("articles")
      .select("id,title,slug,excerpt,why_it_matters,source_name,source_url,content_type,published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(60)
      .then((r) => r.data ?? []),
    supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true }).eq("status", "subscribed"),
  ]);
  if (!data) notFound();
  const edition = data as Edition;

  return (
    <>
      <PageTitle
        title={edition.title}
        description={newsletterTypeLabel(edition.newsletter_type)}
        back={{ href: "/admin/newsletter", label: "Newsletter" }}
      />
      <FreshOnNavigate>
        <EditionBuilder
        edition={edition}
        articles={articles}
        role={staff.role}
        staffEmail={staff.email}
        siteUrl={siteUrl}
        email={emailStatus()}
        aiConfigured={isAiConfigured()}
        subscriberCount={subscribers ?? 0}
      />
      </FreshOnNavigate>
    </>
  );
}
