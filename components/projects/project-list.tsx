import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { KindBadge } from "./kind-badge";

/** Compact, index-style list for secondary projects. */
export function ProjectList({ projects, showKind = true }: { projects: Project[]; showKind?: boolean }) {
  return (
    <ul className="border-t border-line">
      {projects.map((p) => (
        <li key={p.slug} className="border-b border-line">
          <Link
            href={`/work/${p.slug}`}
            className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 transition-colors md:grid-cols-12 md:px-2 md:hover:bg-bg-elevated"
          >
            <span className="font-medium text-fg md:col-span-3">{p.name}</span>
            <ArrowUpRight aria-hidden className="size-4 self-center text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg md:order-last md:col-span-1 md:justify-self-end" />
            <span className="col-span-2 text-[0.9375rem] text-fg-muted md:col-span-4">{p.tagline}</span>
            <span className="col-span-2 meta md:col-span-2">{showKind ? <KindBadge kind={p.kind} /> : p.status}</span>
            <span className="col-span-2 meta truncate md:col-span-2">{p.stack.slice(0, 3).join(" · ")}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
