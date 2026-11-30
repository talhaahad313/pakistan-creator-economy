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
          background: "#0c3b2a",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 54, fontWeight: 800, color: "#efffe0", letterSpacing: -3 }}>
            pce<span style={{ color: "#c8f03c" }}>.</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "#c8f03c", textTransform: "uppercase" }}>
            Pakistan Creator Economy
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 800, color: "#efffe0", letterSpacing: -4, lineHeight: 1 }}>
            Pakistan&apos;s creator economy, decoded.
          </div>
          <div style={{ fontSize: 32, color: "#b9d8c3", maxWidth: 900, lineHeight: 1.3, marginTop: 28 }}>{SITE_TAGLINE}</div>
        </div>
      </div>
    ),
    size,
  );
}
