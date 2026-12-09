import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionProps = {
  id?: string;
  index?: string;
  label: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/**
 * Editorial section: a numbered label column on the left, content on the right.
 * On small screens the label sits above the content.
 */
export function Section({ id, index, label, title, intro, children, className }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("container-page py-24 md:py-32", className)}>
      <div className="grid gap-y-10 border-t border-line pt-6 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-3">
          <p className="meta flex items-center gap-2.5 md:sticky md:top-24">
            {index ? <span className="text-fg">{index}</span> : null}
            <span aria-hidden className="h-px w-5 bg-line-strong" />
            <span>{label}</span>
          </p>
        </div>
        <div className="md:col-span-9">
          {title ? (
            <Reveal>
              <h2 id={headingId} className="font-serif text-[2.5rem] leading-[1.05] tracking-[-0.015em] text-fg sm:text-5xl md:text-[3.5rem]">
                {title}
              </h2>
            </Reveal>
          ) : null}
          {intro ? (
            <Reveal delay={0.05}>
              <div className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">{intro}</div>
            </Reveal>
          ) : null}
          <div className={cn(title || intro ? "mt-14 md:mt-16" : undefined)}>{children}</div>
        </div>
      </div>
    </section>
  );
}
