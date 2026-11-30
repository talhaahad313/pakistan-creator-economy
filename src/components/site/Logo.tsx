import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Stacked wordmark: small red "PAKISTAN" over a serif "Creator Economy". */
export function Logo({
  inverted = false,
  size = "md",
  href = "/",
}: {
  inverted?: boolean;
  size?: "sm" | "md" | "lg";
  href?: string | null;
}) {
  const mark = (
    <span className="inline-flex flex-col leading-none" aria-label={SITE_NAME}>
      <span
        className={cn(
          "font-sans font-bold uppercase tracking-[0.22em]",
          inverted ? "text-white" : "text-brand",
          size === "sm" && "text-[0.5625rem]",
          size === "md" && "text-[0.625rem]",
          size === "lg" && "text-xs",
        )}
      >
        Pakistan
      </span>
      <span
        className={cn(
          "font-serif font-semibold tracking-[-0.02em]",
          inverted ? "text-white" : "text-ink",
          size === "sm" && "mt-0.5 text-lg",
          size === "md" && "mt-1 text-[1.5rem] sm:text-[1.75rem]",
          size === "lg" && "mt-1.5 text-4xl",
        )}
      >
        Creator Economy
      </span>
    </span>
  );

  if (!href) return mark;
  return (
    <Link href={href} className="inline-block" aria-label={`${SITE_NAME} — home`}>
      {mark}
    </Link>
  );
}
