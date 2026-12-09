import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data/experience";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";
import { formatMonth } from "@/lib/utils";

function period(start: string | null, end: string | null, current: boolean) {
  const from = start ? formatMonth(start) : null;
  const to = current ? "Present" : end ? formatMonth(end) : null;
  if (from && to) return `${from} — ${to}`;
  return from ?? to;
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title="Where I’ve been building."
      intro="Nine-plus years of shipping software, mostly mobile — working inside product teams where engineering quality and user experience matter equally."
    >
      <ol className="relative">
        {experience.map((role, i) => {
          const when = period(role.start, role.end, role.current);
          return (
            <li key={`${role.company}-${role.role}`} className="relative grid gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-9 md:gap-10">
              <Reveal delay={i * 0.05} className="md:col-span-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className={
                      role.current
                        ? "size-2 rounded-full bg-accent animate-pulse-dot"
                        : "size-2 rounded-full border border-line-strong"
                    }
                  />
                  {when ? <span className="meta">{when}</span> : role.current ? <span className="meta">Current</span> : null}
                </div>
                <h3 className="mt-4 font-serif text-4xl leading-none tracking-[-0.01em] text-fg md:text-[2.75rem]">
                  {role.companyUrl ? (
                    <a href={role.companyUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-1">
                      {role.company}
                      <ArrowUpRight aria-hidden className="mt-1 size-4 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    role.company
                  )}
                </h3>
                <p className="mt-2 text-fg-muted">{role.role}</p>
              </Reveal>

              <Reveal delay={i * 0.05 + 0.05} className="md:col-span-5">
                {role.summary ? <p className="mb-4 text-fg">{role.summary}</p> : null}
                <ul className="space-y-2.5 text-fg-muted">
                  {role.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                {role.stack.length ? (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {role.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                ) : null}
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
