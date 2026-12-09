import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

const size = { width: 180, height: 180 };

export async function GET() {
  const serif = await readFile(path.join(process.cwd(), "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0e0e0d", position: "relative" }}>
        <span style={{ fontFamily: "Serif", fontSize: 140, color: "#ecebe6", marginTop: -22 }}>n</span>
        <div style={{ position: "absolute", top: 40, right: 42, width: 20, height: 20, borderRadius: 999, background: "#ff7556" }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Serif", data: serif, style: "normal", weight: 400 }] },
  );
}
