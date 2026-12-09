import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";

function Anchor({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href} {...props} />;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}

/** Callout — usable in MDX as <Callout>…</Callout>. */
function Callout({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <aside className="not-prose my-8 rounded-xl border border-line bg-bg-elevated px-5 py-4 text-[0.95rem] leading-relaxed text-fg-muted">
      {title ? <p className="meta mb-1.5 !text-accent">{title}</p> : null}
      <div className="[&>p+p]:mt-3">{children}</div>
    </aside>
  );
}

export const mdxComponents: MDXComponents = {
  a: Anchor,
  Callout,
};
