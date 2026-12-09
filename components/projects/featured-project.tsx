import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "./project-visual";
import { KindBadge } from "./kind-badge";

export function FeaturedProject({ project, index, flip }: { project: Project; index: number; flip?: boolean }) {
  return (
    <Reveal>
      <Link href={`/work/${project.slug}`} className="group grid items-center gap-7 md:grid-cols-9 md:gap-10">
        <div className={cn("md:col-span-5", flip && "md:order-2")}>
          <ProjectVisual kind={project.visual} />
        </div>
        <div className={cn("md:col-span-4", flip && "md:order-1")}>
          <div className="flex items-center justify-between">
            <KindBadge kind={project.kind} org={project.org} />
            <span className="meta">{String(index).padStart(2, "0")}</span>
          </div>
          <h3 className="mt-5 font-serif text-[2rem] leading-[1.05] tracking-[-0.01em] text-fg md:text-[2.5rem]">
            <span className="link-underline">{project.name}</span>
          </h3>
          <p className="mt-2 text-fg">{project.tagline}</p>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-muted">{project.description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
            <div>
              <dt className="meta">Role</dt>
              <dd className="mt-1 text-fg-muted">{project.role}</dd>
            </div>
            <div>
              <dt className="meta">Status</dt>
              <dd className="mt-1 text-fg-muted">{project.status}</dd>
            </div>
          </dl>
          <p className="meta mt-4 leading-5">{project.stack.join(" · ")}</p>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
            View project
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
