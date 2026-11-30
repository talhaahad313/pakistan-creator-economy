import Link from "next/link";

export default function NotFound() {
  return (
    <div className="site-container pb-28 pt-16 sm:pt-24">
      <div className="mx-auto max-w-[34rem]">
        <p className="kicker text-brand">Error 404</p>
        <h1 className="mt-2 font-display text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
          We could not find that page.
        </h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-slate">
          The story may have been moved or unpublished. Start again from the homepage, or go straight to the news.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/"
            className="btn btn-primary"
          >
            Homepage
          </Link>
          <Link
            href="/news"
            className="btn btn-outline"
          >
            News
          </Link>
        </div>
      </div>
    </div>
  );
}
