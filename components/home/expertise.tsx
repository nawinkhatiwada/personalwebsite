import { skillGroups } from "@/data/skills";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { pad } from "@/lib/utils";

export function Expertise() {
  return (
    <Section
      id="expertise"
      index="03"
      label="Expertise"
      title="The toolkit."
      intro="Grouped by what it’s for rather than how long I’ve used it. Everything here comes from real, shipped work and hands-on projects."
    >
      <div className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal
            key={group.id}
            delay={(i % 3) * 0.06}
            className="group border-b border-r border-line p-6 transition-colors duration-500 hover:bg-bg-elevated md:p-7"
          >
            <p className="meta flex items-center justify-between">
              <span>{pad(i + 1)}</span>
              <span aria-hidden className="size-1.5 rounded-full bg-line-strong transition-colors duration-500 group-hover:bg-accent" />
            </p>
            <h3 className="mt-8 text-lg font-medium tracking-[-0.01em] text-fg">{group.title}</h3>
            <p className="mt-1 text-sm text-fg-subtle">{group.blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5 text-[0.9375rem] text-fg-muted">
              {group.items.map((item, j) => (
                <li key={item} className="flex items-center gap-3">
                  {item}
                  {j < group.items.length - 1 ? <span aria-hidden className="text-line-strong">/</span> : null}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
