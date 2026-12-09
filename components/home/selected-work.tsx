import { ArrowRight } from "lucide-react";
import { featuredProjects, projects } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button-link";
import { FeaturedProject } from "@/components/projects/featured-project";
import { ProjectList } from "@/components/projects/project-list";

export function SelectedWork() {
  const rest = projects.filter((p) => !p.featured);
  return (
    <Section
      id="work"
      index="04"
      label="Work"
      title="Selected work."
      intro={
        <>
          Professional products, personal projects and open explorations — each clearly labelled.
          Company products belong to the teams that build them; I describe my part.
        </>
      }
    >
      <div className="space-y-20 md:space-y-28">
        {featuredProjects.map((p, i) => (
          <FeaturedProject key={p.slug} project={p} index={i + 1} flip={i % 2 === 1} />
        ))}
      </div>

      {rest.length ? (
        <div className="mt-24">
          <p className="meta mb-5">More projects &amp; open source</p>
          <ProjectList projects={rest} />
        </div>
      ) : null}

      <div className="mt-10">
        <ButtonLink href="/work" variant="secondary">
          All work
          <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </ButtonLink>
      </div>
    </Section>
  );
}
