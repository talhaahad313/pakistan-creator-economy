import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EditionBlocks } from "@/components/site/EditionView";
import { SubscribeForm } from "@/components/site/SubscribeForm";
import { newsletterTypeLabel } from "@/lib/constants";
import { getSentEditionBySlug, listSentEditions } from "@/lib/data/public";
import { formatDate } from "@/lib/utils";

type Props = PageProps<"/newsletter/[slug]">;

export async function generateStaticParams() {
  const editions = await listSentEditions(20);
  return editions.length > 0 ? editions.map((e) => ({ slug: e.slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const edition = await getSentEditionBySlug(slug);
  if (!edition) return { title: "Edition not found", robots: { index: false } };
  return {
    title: edition.subject || edition.title,
    description: edition.preview_text || edition.introduction || undefined,
    alternates: { canonical: `/newsletter/${edition.slug}` },
    robots: edition.is_demo ? { index: false, follow: false } : undefined,
  };
}

export default function EditionPage({ params }: Props) {
  return (
    <div className="site-container pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-[44rem]">
        <Suspense fallback={<div aria-busy className="h-96 animate-pulse bg-mist" />}>
          <EditionContent params={params} />
        </Suspense>
        <div className="mt-14 border-t border-rule pt-6">
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.035em]">Get the next edition by email</h2>
          <SubscribeForm source="edition-page" className="mt-4" />
        </div>
      </div>
    </div>
  );
}

async function EditionContent({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  const edition = await getSentEditionBySlug(slug);
  if (!edition) notFound();

  return (
    <article>
      <p className="kicker flex flex-wrap items-center gap-2">
        <Link href="/newsletter" className="text-brand hover:underline">
          Newsletter
        </Link>
        <span aria-hidden className="text-rule">/</span>
        <span className="text-slate">{newsletterTypeLabel(edition.newsletter_type)}</span>
        {edition.is_demo && (
          <span className="border border-ink px-1 py-px text-[0.5625rem] leading-none tracking-[0.12em] text-ink">
            Demo
          </span>
        )}
      </p>
      <h1 className="mt-3 font-display text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
        {edition.subject || edition.title}
      </h1>
      <p className="mt-4 border-y border-rule py-3 text-[0.8125rem] text-slate">
        Sent {formatDate(edition.sent_at)}
      </p>
      {edition.introduction && (
        <p className="mt-8 text-[1.0625rem] leading-relaxed sm:text-lg">{edition.introduction}</p>
      )}
      <div className="mt-8">
        <EditionBlocks edition={edition} />
      </div>
    </article>
  );
}
