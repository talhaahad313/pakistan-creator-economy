import { NEWSLETTER_TYPES } from "@/lib/constants";
import { SubscribeForm } from "./SubscribeForm";

/** Full-width sign-up band used on the homepage and at the end of articles. */
export function NewsletterBand({ source = "homepage" }: { source?: string }) {
  return (
    <section aria-labelledby="newsletter-band-title" className="bg-ink text-white">
      <div className="site-container grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="kicker text-white/60">Newsletter</p>
          <h2
            id="newsletter-band-title"
            className="mt-3 font-serif text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl"
          >
            The creator economy, explained for Pakistan.
          </h2>
          <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-white/70">
            Short, useful and free. Read by creators who want to understand the business behind the content.
          </p>
        </div>
        <div className="flex flex-col justify-center">
          <SubscribeForm tone="dark" source={source} />
          <ul className="mt-8 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-2">
            {NEWSLETTER_TYPES.map((n) => (
              <li key={n.value}>
                <p className="text-[0.9375rem] font-semibold">{n.label}</p>
                <p className="kicker mt-1 text-brand">{n.cadence}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">{n.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
