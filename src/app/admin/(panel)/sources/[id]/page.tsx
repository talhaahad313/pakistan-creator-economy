import { FreshOnNavigate } from "@/components/admin/FreshOnNavigate";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { Card, PageTitle } from "@/components/admin/ui";
import { requireStaff } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Source } from "@/lib/types";
import { SourceForm } from "../SourceForm";

export const metadata: Metadata = { title: "Source" };

/** `/admin/sources/new` creates; `/admin/sources/<id>` edits. */
export default async function SourcePage({ params }: PageProps<"/admin/sources/[id]">) {
  const staff = await requireStaff();
  const { id } = await params;
  const isNew = id === "new";

  let source: Source | undefined;
  if (!isNew) {
    if (!z.uuid().safeParse(id).success) notFound();
    const supabase = await createServerSupabase();
    const { data } = await supabase.from("sources").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    source = data as Source;
  }

  return (
    <>
      <PageTitle title={source ? source.name : "Add source"} back={{ href: "/admin/sources", label: "Sources" }} />
      <Card className="max-w-3xl">
        <FreshOnNavigate>
        <SourceForm source={source} canDelete={staff.role === "admin"} />
      </FreshOnNavigate>
      </Card>
    </>
  );
}
