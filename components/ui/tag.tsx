import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.6875rem] leading-5 text-fg-muted", className)}>
      {children}
    </span>
  );
}
