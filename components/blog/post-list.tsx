import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { getCategory } from "@/data/writing";
import { formatDate } from "@/lib/utils";

export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="border-t border-line">
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-line">
          <Link href={`/writing/${post.slug}`} className="group grid gap-2 py-7 md:grid-cols-12 md:gap-6">
            <span className="meta md:col-span-2 md:pt-1.5">
              <time dateTime={post.date}>{formatDate(post.date, "short")}</time>
            </span>
            <span className="md:col-span-8">
              <span className="flex items-center gap-2">
                <span className="font-serif text-2xl leading-tight text-fg md:text-[1.75rem]">
                  <span className="link-underline">{post.title}</span>
                </span>
                {post.draft ? (
                  <span className="meta rounded-full border border-accent px-2 !text-accent">Draft</span>
                ) : null}
              </span>
              <span className="mt-2 block text-[0.9375rem] leading-relaxed text-fg-muted">{post.description}</span>
            </span>
            <span className="meta md:col-span-2 md:pt-1.5 md:text-right">
              {getCategory(post.category)?.title} · {post.readingMinutes} min
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
