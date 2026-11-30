import type { Metadata } from "next";
import {
  Anton,
  Archivo,
  Archivo_Black,
  Barlow,
  Barlow_Condensed,
  Caveat,
  DM_Sans,
  Fraunces,
  IBM_Plex_Mono,
  Libre_Franklin,
  Source_Serif_4,
} from "next/font/google";
import { StyleSwitcher } from "@/components/site/StyleSwitcher";
import "./mocks.css";

// PREVIEW ONLY. Fonts used by the preview styles (everything except 6). They load on /style pages only.
const anton = Anton({ variable: "--f-anton", weight: "400", subsets: ["latin"], display: "swap" });
const archivo = Archivo({ variable: "--f-archivo", subsets: ["latin"], display: "swap" });
const archivoBlack = Archivo_Black({ variable: "--f-archivo-black", weight: "400", subsets: ["latin"], display: "swap" });
const barlow = Barlow_Condensed({ variable: "--f-barlow", weight: "700", subsets: ["latin"], display: "swap" });
const barlowBody = Barlow({ variable: "--f-barlow-body", weight: ["400", "500", "600"], subsets: ["latin"], display: "swap" });
const caveat = Caveat({ variable: "--f-caveat", subsets: ["latin"], display: "swap" });
const dmSans = DM_Sans({ variable: "--f-dm", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({ variable: "--f-fraunces", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });
const plex = IBM_Plex_Mono({ variable: "--f-plex", weight: ["400", "500"], subsets: ["latin"], display: "swap" });
const franklin = Libre_Franklin({ variable: "--f-franklin", subsets: ["latin"], display: "swap" });
const sourceSerif = Source_Serif_4({ variable: "--f-source", subsets: ["latin"], display: "swap" });
const fonts = [anton, archivo, archivoBlack, barlow, barlowBody, caveat, dmSans, fraunces, plex, franklin, sourceSerif];

export const metadata: Metadata = {
  // Design previews must never be indexed as if they were the publication.
  robots: { index: false, follow: false },
};

export default function StyleLayout({ children }: LayoutProps<"/style">) {
  return (
    <div className={fonts.map((f) => f.variable).join(" ")}>
      <StyleSwitcher />
      {children}
    </div>
  );
}
