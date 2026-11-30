import { FreshOnNavigate } from "@/components/admin/FreshOnNavigate";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { CarouselEditor } from "@/components/admin/CarouselEditor";
import { PageTitle } from "@/components/admin/ui";
import type { SlideData } from "@/components/carousel/Slide";
import { requireStaff } from "@/lib/auth";
import { SITE_NAME, templateLabel } from "@/lib/constants";
import { siteUrl } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";
import type { CarouselProject } from "@/lib/types";

export const metadata: Metadata = { title: "Carousel" };

/** Text for the bottom-left of every slide: Instagram handle, else the site address. */
function footerText(instagramUrl: string | null): string {
  if (instagramUrl) {
    try {
      const handle = new URL(instagramUrl).pathname.split("/").filter(Boolean)[0];
      if (handle) return `@${handle}`;
    } catch {
      /* fall through */
    }
  }
  const host = siteUrl.replace(/^https?:\/\//, "");
  return /^(localhost|127\.|\[::1\])/.test(host) || host.endsWith(".vercel.app") ? SITE_NAME : host;
}

export default async function CarouselPage({ params, searchParams }: PageProps<"/admin/carousels/[id]">) {
  const staff = await requireStaff();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const { created } = await searchParams;

  const supabase = await createServerSupabase();
  const [{ data: project }, { data: slides }, { data: settings }] = await Promise.all([
    supabase.from("carousel_projects").select("*, article:articles(id,title,slug,status)").eq("id", id).maybeSingle(),
    supabase
      .from("carousel_slides")
      .select("slide_type,headline,body,background_style,image_url")
      .eq("carousel_id", id)
      .order("slide_number"),
    supabase.from("site_settings").select("instagram_url").eq("id", 1).maybeSingle(),
  ]);
  if (!project) notFound();

  const { article, ...rest } = project as CarouselProject & {
    ai_assisted: boolean;
    article: { id: string; title: string; slug: string; status: string } | null;
  };

  return (
    <>
      <PageTitle
        title={rest.title}
        description={templateLabel(rest.template)}
        back={{ href: "/admin/carousels", label: "Instagram Carousels" }}
      />
      <FreshOnNavigate>
        <CarouselEditor
        project={rest}
        initialSlides={(slides ?? []) as SlideData[]}
        role={staff.role}
        footer={footerText(settings?.instagram_url ?? null)}
        article={article}
        justCreated={Boolean(created)}
      />
      </FreshOnNavigate>
    </>
  );
}
