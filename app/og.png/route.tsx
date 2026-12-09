import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";
import { og, ogFonts, OgFrame } from "@/lib/og";

export const dynamic = "force-static";

/** Emitted as /og.png at build time — a real .png so GitHub Pages serves the right content type. */
const size = { width: 1200, height: 630 };

export async function GET() {
  return new ImageResponse(
    (
      <OgFrame eyebrow={`${siteConfig.jobTitle} · ${siteConfig.location.label}`} footer={`${siteConfig.specialty} · Kotlin · Media · AI`}>
        <div style={{ display: "flex", fontFamily: "Serif", fontSize: 128, lineHeight: 1, letterSpacing: -3 }}>
          <span style={{ fontStyle: "italic" }}>Nabin</span>
          <span>&nbsp;Khatiwada</span>
          <span style={{ color: og.accent }}>.</span>
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 32, color: og.muted, maxWidth: 900, lineHeight: 1.35 }}>
          {siteConfig.headline}
        </div>
      </OgFrame>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
