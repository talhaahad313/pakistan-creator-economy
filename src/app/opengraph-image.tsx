import { ImageResponse } from "next/og";
import { SITE_TAGLINE } from "@/lib/constants";

export const alt = "Pakistan Creator Economy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing image, used wherever a page has no image of its own. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: 72,
          borderTop: "16px solid #171717",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 8,
              color: "#c3262e",
              textTransform: "uppercase",
            }}
          >
            Pakistan
          </div>
          <div style={{ fontSize: 104, fontWeight: 700, color: "#171717", letterSpacing: -3, marginTop: 6 }}>
            Creator Economy
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ fontSize: 34, color: "#5c5c5c", maxWidth: 820, lineHeight: 1.3 }}>{SITE_TAGLINE}</div>
          <div style={{ width: 56, height: 56, background: "#c3262e" }} />
        </div>
      </div>
    ),
    size,
  );
}
