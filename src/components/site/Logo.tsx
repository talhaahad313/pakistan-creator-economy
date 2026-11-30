import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** "pce." mark with the full name beside it in small capitals. */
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
    <span className="inline-flex items-center gap-2.5" aria-label={SITE_NAME}>
      <span
        className={cn(
          "font-display font-extrabold leading-none tracking-[-0.035em]",
          inverted ? "text-white" : "text-ink",
          size === "sm" && "text-2xl",
          size === "md" && "text-[1.875rem]",
          size === "lg" && "text-5xl",
        )}
      >
        pce<span className={inverted ? "text-lime" : "text-brand"}>.</span>
      </span>
      <span
        className={cn(
          "border-l pl-2.5 font-sans font-bold uppercase leading-[1.2] tracking-[0.08em]",
          inverted ? "border-white/25 text-white/75" : "border-rule text-slate",
          size === "sm" && "text-[0.5rem]",
          size === "md" && "text-[0.5625rem]",
          size === "lg" && "text-[0.6875rem]",
        )}
      >
        Pakistan
        <br />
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
