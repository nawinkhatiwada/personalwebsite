import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { categories } from "@/data/writing";
import { getAllPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getAllPosts()).filter((p) => !p.draft);
  const usedCategories = categories.filter((c) => posts.some((p) => p.category === c.id));
  const latest = posts[0]?.updated ?? posts[0]?.date;

  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/work"), changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((p) => ({ url: absoluteUrl(`/work/${p.slug}`), changeFrequency: "yearly" as const, priority: 0.6 })),
    { url: absoluteUrl("/writing"), changeFrequency: "weekly", priority: 0.7, ...(latest ? { lastModified: latest } : {}) },
    ...usedCategories.map((c) => ({ url: absoluteUrl(`/writing/category/${c.id}`), changeFrequency: "weekly" as const, priority: 0.4 })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/writing/${p.slug}`),
      lastModified: p.updated ?? p.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
