import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { categories } from "@/data/writing";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

const frontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  category: z.enum(categories.map((c) => c.id) as [string, ...string[]]),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & { source: string };

/** Drafts are visible in development (or with SHOW_DRAFTS=1) and never in production builds. */
const showDrafts = process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

const toIso = (d: Date) => d.toISOString().slice(0, 10);

function readingMinutes(source: string) {
  const words = source.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

async function parseFile(file: string): Promise<Post> {
  const raw = await fs.readFile(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.mdx?$/, "");
  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in content/blog/${file}: ${parsed.error.message}`);
  }
  const fm = parsed.data;
  return {
    slug,
    title: fm.title,
    description: fm.description,
    date: toIso(fm.date),
    updated: fm.updated ? toIso(fm.updated) : undefined,
    category: fm.category,
    tags: fm.tags,
    draft: fm.draft,
    readingMinutes: readingMinutes(content),
    source: content,
  };
}

async function loadAll(): Promise<Post[]> {
  let files: string[] = [];
  try {
    files = await fs.readdir(POSTS_DIR);
  } catch {
    return [];
  }
  const posts = await Promise.all(
    files.filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_")).map(parseFile),
  );
  return posts
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getAllPosts(): Promise<PostMeta[]> {
  const posts = await loadAll();
  return posts.map((post) => {
    const meta: Partial<Post> = { ...post };
    delete meta.source;
    return meta as PostMeta;
  });
}

export async function getPost(slug: string): Promise<Post | null> {
  const posts = await loadAll();
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getPostsByCategory(category: string): Promise<PostMeta[]> {
  const posts = await getAllPosts();
  return posts.filter((p) => p.category === category);
}

/** Placeholder used by generateStaticParams when there are no posts yet (static export requires ≥1 param). */
export const PLACEHOLDER_SLUG = "__placeholder__";
