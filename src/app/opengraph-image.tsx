import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview shown when a page is shared on WhatsApp or social media. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#22110a",
          color: "#fdfbf9",
        }}
      >
        <div style={{ fontSize: 104, letterSpacing: 14 }}>MADEBEAUTY</div>
        <div style={{ fontSize: 40, letterSpacing: 30, color: "#e3c39d" }}>
          SPA
        </div>
        <div style={{ width: 120, height: 3, margin: 40, background: "#b98768" }} />
        <div style={{ fontSize: 36 }}>{siteConfig.tagline}</div>
      </div>
    ),
    size,
  );
}
