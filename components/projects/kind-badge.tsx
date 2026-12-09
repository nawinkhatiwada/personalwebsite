import type { ProjectKind } from "@/data/projects";
import { cn } from "@/lib/utils";

const labels: Record<ProjectKind, string> = {
  professional: "Professional",
  personal: "Personal",
  exploration: "Exploration",
};

/** Always-visible label distinguishing professional work, personal projects and explorations. */
export function KindBadge({ kind, org, className }: { kind: ProjectKind; org?: string; className?: string }) {
  return (
    <span className={cn("meta inline-flex items-center gap-2", className)}>
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          kind === "professional" && "bg-fg",
          kind === "personal" && "border border-fg-subtle",
          kind === "exploration" && "bg-accent",
        )}
      />
      {labels[kind]}
      {org ? <span className="text-fg-subtle">· {org}</span> : null}
    </span>
  );
}
