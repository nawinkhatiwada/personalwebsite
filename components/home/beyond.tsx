import { Dumbbell, Lightbulb, Rocket, Sparkles, Trophy, type LucideIcon } from "lucide-react";
import { interests, type Interest } from "@/data/interests";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const icons: Record<Interest["id"], LucideIcon> = {
  product: Rocket,
  ai: Sparkles,
  fitness: Dumbbell,
  futsal: Trophy,
  ideas: Lightbulb,
};

export function Beyond() {
  return (
    <Section id="beyond" index="05" label="Beyond code" title="Off the keyboard.">
      <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map((item, i) => {
          const Icon = icons[item.id];
          return (
            <li key={item.id} className="border-t border-line py-6">
              <Reveal delay={(i % 3) * 0.05} className="flex gap-4">
                <Icon aria-hidden className="mt-0.5 size-[18px] shrink-0 text-fg-subtle" strokeWidth={1.5} />
                <div>
                  <p className="font-medium text-fg">{item.title}</p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-fg-muted">{item.note}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
