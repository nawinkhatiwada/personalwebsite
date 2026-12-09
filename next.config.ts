import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages: `next build` writes a fully static site to
 * ./out. Cache Components / Partial Prefetching are not supported with
 * `output: "export"`, so they are off. Everything is rendered at build time.
 */
const nextConfig: NextConfig = {
  output: "export",
  // /work → /work/index.html: the most reliable layout for GitHub Pages.
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
