import Link from "next/link";
import { categories } from "@/data/writing";
import type { PostMeta } from "@/lib/posts";
import { cn } from "@/lib/utils";

/** Category filter. Categories without posts are hidden to avoid dead ends. */
export function CategoryNav({ posts, active }: { posts: PostMeta[]; active?: string }) {
  const counts = new Map<string, number>();
  posts.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
  const visible = categories.filter((c) => counts.get(c.id));
  if (!visible.length) return null;

  const item = (href: string, label: string, count: number, isActive: boolean) => (
    <li key={href}>
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
          isActive ? "border-fg bg-fg text-bg" : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
        )}
      >
        {label}
        <span className={cn("font-mono text-[0.6875rem]", isActive ? "text-bg/70" : "text-fg-subtle")}>{count}</span>
      </Link>
    </li>
  );

  return (
    <nav aria-label="Categories" className="mt-10">
      <ul className="flex flex-wrap gap-2">
        {item("/writing", "All", posts.length, !active)}
        {visible.map((c) => item(`/writing/category/${c.id}`, c.title, counts.get(c.id) ?? 0, active === c.id))}
      </ul>
    </nav>
  );
}
