import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { UnsubscribeForm } from "./UnsubscribeForm";

export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
};

export default function UnsubscribePage({ searchParams }: PageProps<"/unsubscribe">) {
  return (
    <div className="site-container pb-24 pt-12 sm:pt-20">
      <div className="mx-auto max-w-[34rem]">
        <p className="kicker text-brand">Newsletter</p>
        <h1 className="mt-2 font-display text-[2.25rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Unsubscribe
        </h1>
        <div className="mt-8 border-t border-rule pt-6">
          <Suspense fallback={<p className="text-slate">Loading…</p>}>
            <UnsubscribeContent searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

async function UnsubscribeContent({ searchParams }: Pick<PageProps<"/unsubscribe">, "searchParams">) {
  const { token } = await searchParams;
  const value = Array.isArray(token) ? token[0] : token;

  if (!value) {
    return (
      <div className="text-[0.9375rem] leading-relaxed">
        <p>
          To unsubscribe, use the link at the bottom of any email we have sent you. Each link is unique to
          your subscription.
        </p>
        <p className="mt-4">
          <Link href="/" className="font-semibold underline decoration-brand underline-offset-4 hover:text-brand">
            Back to the homepage
          </Link>
        </p>
      </div>
    );
  }

  // The link itself changes nothing: mail scanners often open links
  // automatically, so the reader confirms with a button.
  return <UnsubscribeForm token={value} />;
}
