import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-fg text-bg hover:bg-[color-mix(in_oklab,var(--fg)_86%,var(--bg))]",
  secondary:
    "border border-line-strong text-fg hover:border-fg hover:bg-bg-elevated",
  ghost: "text-fg-muted hover:text-fg",
};

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function ButtonLink({ href, variant = "primary", external, className, children }: ButtonLinkProps) {
  const cls = cn(
    "group inline-flex h-11 items-center gap-2 rounded-full px-5 text-[0.9375rem] font-medium transition-[background-color,border-color,color,transform] duration-300 active:scale-[0.98]",
    styles[variant],
    className,
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
