import { Suspense } from "react";
import { RouteFallback } from "@/components/ui/route-fallback";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, kindLabels, projects } from "@/data/projects";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectVisual } from "@/components/projects/project-visual";
import { KindBadge } from "@/components/projects/kind-badge";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";
import { ButtonLink } from "@/components/ui/button-link";
import { JsonLd } from "@/components/ui/json-ld";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.name,
    description: `${project.tagline}. ${project.description}`,
    path: `/work/${project.slug}`,
  });
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}

async function ProjectPageContent({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const paragraphs = project.details?.length ? project.details : [project.description];

  const meta = [
    { term: "Type", value: kindLabels[project.kind].label },
    ...(project.org ? [{ term: "Company", value: project.org }] : []),
    { term: "Role", value: project.role },
    { term: "Status", value: project.status },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.name, path: `/work/${project.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": project.kind === "exploration" ? "CreativeWork" : "SoftwareSourceCode",
            name: project.name,
            description: project.description,
            url: absoluteUrl(`/work/${project.slug}`),
            ...(project.links.github ? { codeRepository: project.links.github } : {}),
            ...(project.kind === "personal" ? { author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url } } : {}),
            keywords: project.stack.join(", "),
          },
        ]}
      />
      <PageHeader eyebrow={kindLabels[project.kind].label} title={project.name} intro={project.tagline} back={{ href: "/work", label: "All work" }}>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.links.live ? (
            <ButtonLink href={project.links.live} external>
              Visit <ArrowUpRight aria-hidden className="size-4" />
            </ButtonLink>
          ) : null}
          {project.links.github ? (
            <ButtonLink href={project.links.github} external variant={project.links.live ? "secondary" : "primary"}>
              <GitHubIcon className="size-4" /> View on GitHub
            </ButtonLink>
          ) : null}
        </div>
      </PageHeader>

      <div className="container-page">
        <Reveal>
          <ProjectVisual kind={project.visual} className="rounded-2xl" wide />
        </Reveal>

        <div className="grid gap-12 py-16 md:grid-cols-12 md:gap-10 md:py-24">
          <Reveal className="md:col-span-4">
            <dl className="divide-y divide-line border-y border-line">
              {meta.map((m) => (
                <div key={m.term} className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="meta">{m.term}</dt>
                  <dd className="text-right text-[0.9375rem] text-fg">{m.value}</dd>
                </div>
              ))}
            </dl>
            <p className="meta mt-8 mb-3">Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
            <KindBadge kind={project.kind} org={project.org} />
            <div className="mt-6 space-y-5 text-lg leading-[1.75] text-fg-muted">
              {paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-fg" : undefined}>
                  {p}
                </p>
              ))}
            </div>
            {project.note ? (
              <p className="mt-10 border-l border-accent pl-4 text-sm leading-relaxed text-fg-subtle">{project.note}</p>
            ) : null}
          </Reveal>
        </div>

        <Link href={`/work/${next.slug}`} className="group mb-8 flex items-end justify-between gap-6 border-t border-line py-10">
          <span>
            <span className="meta">Next project</span>
            <span className="mt-2 block font-serif text-4xl text-fg md:text-5xl">
              <span className="link-underline">{next.name}</span>
            </span>
          </span>
          <ArrowRight aria-hidden className="mb-2 size-6 shrink-0 text-fg-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg" />
        </Link>
      </div>
    </>
  );
}
