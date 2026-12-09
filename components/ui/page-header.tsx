import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "./reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  back?: { href: string; label: string };
  children?: React.ReactNode;
};

export function PageHeader({ eyebrow, title, intro, back, children }: PageHeaderProps) {
  return (
    <header className="container-page pt-12 pb-14 md:pt-20 md:pb-20">
      {back ? (
        <Link href={back.href} className="meta group mb-10 inline-flex items-center gap-1.5 transition-colors hover:text-fg">
          <ArrowLeft aria-hidden className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          {back.label}
        </Link>
      ) : null}
      <Reveal y={8}>
        <p className="meta flex items-center gap-2.5">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          {eyebrow}
        </p>
        <h1 className="mt-6 max-w-5xl font-serif text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.98] tracking-[-0.025em] text-fg">
          {title}
        </h1>
        {intro ? <div className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{intro}</div> : null}
        {children}
      </Reveal>
    </header>
  );
}
