import { readFile } from "node:fs/promises";
import path from "node:path";

const fontDir = path.join(process.cwd(), "node_modules/@fontsource");

/** Fonts for next/og (Satori supports .woff, not .woff2). */
export async function ogFonts() {
  const [serif, serifItalic, sans, sansMedium] = await Promise.all([
    readFile(path.join(fontDir, "instrument-serif/files/instrument-serif-latin-400-normal.woff")),
    readFile(path.join(fontDir, "instrument-serif/files/instrument-serif-latin-400-italic.woff")),
    readFile(path.join(fontDir, "geist-sans/files/geist-sans-latin-400-normal.woff")),
    readFile(path.join(fontDir, "geist-sans/files/geist-sans-latin-500-normal.woff")),
  ]);
  return [
    { name: "Serif", data: serif, style: "normal" as const, weight: 400 as const },
    { name: "Serif", data: serifItalic, style: "italic" as const, weight: 400 as const },
    { name: "Sans", data: sans, style: "normal" as const, weight: 400 as const },
    { name: "Sans", data: sansMedium, style: "normal" as const, weight: 500 as const },
  ];
}

export const og = {
  bg: "#0e0e0d",
  fg: "#ecebe6",
  muted: "#8b8983",
  line: "#2a2a28",
  accent: "#ff7556",
};

/** Shared frame: ticks along the bottom echo the site's timeline motif. */
export function OgFrame({ eyebrow, children, footer }: { eyebrow: string; children: React.ReactNode; footer: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: og.bg, color: og.fg, padding: "64px 72px", fontFamily: "Sans" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: og.muted }}>
        <div style={{ width: 12, height: 12, borderRadius: 999, background: og.accent }} />
        {eyebrow}
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>{children}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", height: 22, alignItems: "flex-end", gap: 0 }}>
          {Array.from({ length: 132 }).map((_, i) => (
            <div key={i} style={{ width: 1, height: i % 8 === 0 ? 22 : 10, background: i === 100 ? og.accent : i % 8 === 0 ? "#4a4946" : og.line, marginRight: 7 }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: og.muted }}>
          <span>{footer}</span>
          <span>nabinkhatiwada.com.np</span>
        </div>
      </div>
    </div>
  );
}
