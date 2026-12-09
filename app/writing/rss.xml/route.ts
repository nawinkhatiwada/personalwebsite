import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const dynamic = "force-static";

export async function GET() {
  const posts = (await getAllPosts()).filter((p) => !p.draft);
  const items = posts
    .map(
      (p) => `    <item>
      <title>${escape(p.title)}</title>
      <link>${absoluteUrl(`/writing/${p.slug}`)}</link>
      <guid isPermaLink="true">${absoluteUrl(`/writing/${p.slug}`)}</guid>
      <description>${escape(p.description)}</description>
      <category>${escape(p.category)}</category>
      <pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(siteConfig.name)} — Writing</title>
    <link>${absoluteUrl("/writing")}</link>
    <description>${escape(`Articles and notes by ${siteConfig.name}.`)}</description>
    <language>en</language>
    <atom:link href="${absoluteUrl("/writing/rss.xml")}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
