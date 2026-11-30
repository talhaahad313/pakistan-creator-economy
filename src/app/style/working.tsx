import type { ReactNode } from "react";
import type { Section } from "@/lib/constants";
import type { PublicArticle } from "@/lib/types";
import { BRIEF_STYLE, BriefArticle, BriefHome, BriefSection, BriefShell } from "./brief";
import {
  FESTIVAL_STYLES,
  FestivalArticle,
  FestivalHome,
  FestivalSection,
  FestivalShell,
  isFestivalStyle,
} from "./festival";

/**
 * PREVIEW ONLY. The preview styles that are working pages (home, sections,
 * articles) rather than static homepage mock-ups: 7 to 9 (Festival) and 10
 * (Smart brief). Each function returns null for any other style.
 */
export const WORKING_STYLES: readonly string[] = [...FESTIVAL_STYLES, BRIEF_STYLE];
export const isWorkingStyle = (n: string) => WORKING_STYLES.includes(n);

export function renderHome(n: string): ReactNode | null {
  if (isFestivalStyle(n)) {
    return (
      <FestivalShell v={n}>
        <FestivalHome v={n} />
      </FestivalShell>
    );
  }
  if (n === BRIEF_STYLE) {
    return (
      <BriefShell>
        <BriefHome />
      </BriefShell>
    );
  }
  return null;
}

export function renderSection(n: string, section: Section): ReactNode | null {
  if (isFestivalStyle(n)) {
    return (
      <FestivalShell v={n}>
        <FestivalSection v={n} section={section} />
      </FestivalShell>
    );
  }
  if (n === BRIEF_STYLE) {
    return (
      <BriefShell>
        <BriefSection section={section} />
      </BriefShell>
    );
  }
  return null;
}

export function renderArticle(n: string, article: PublicArticle): ReactNode | null {
  if (isFestivalStyle(n)) {
    return (
      <FestivalShell v={n}>
        <FestivalArticle v={n} article={article} />
      </FestivalShell>
    );
  }
  if (n === BRIEF_STYLE) {
    return (
      <BriefShell>
        <BriefArticle article={article} />
      </BriefShell>
    );
  }
  return null;
}
