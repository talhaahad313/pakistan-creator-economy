import { NEWSLETTER_TYPES } from "@/lib/constants";
import { SubscribeForm } from "./SubscribeForm";

/** Sign-up block used at the end of articles. */
export function NewsletterBand({ source = "homepage" }: { source?: string }) {
  return (
    <section aria-labelledby="newsletter-band-title" className="site-container pb-10">
      <div className="grid gap-10 rounded-3xl bg-forest p-7 text-mint sm:p-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="tile-label text-lime">Newsletter</p>
          <h2 id="newsletter-band-title" className="display mt-4 text-[2.25rem] leading-none sm:text-5xl">
            All four, in one email.
          </h2>
          <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-mint/80">
            News, interviews, case studies and guides for Pakistani creators. Short, useful and free.
          </p>
        </div>
        <div className="flex flex-col justify-center">
          <SubscribeForm tone="dark" source={source} />
          <ul className="mt-8 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-2">
            {NEWSLETTER_TYPES.map((n) => (
              <li key={n.value}>
                <p className="text-[0.9375rem] font-bold">{n.label}</p>
                <p className="kicker mt-1 text-lime">{n.cadence}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-mint/70">{n.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
