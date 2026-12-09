import { kindLabels, projects, type ProjectKind } from "@/data/projects";
import { PageHeader } from "@/components/ui/page-header";
import { FeaturedProject } from "@/components/projects/featured-project";
import { ProjectList } from "@/components/projects/project-list";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Projects and products by Nabin Khatiwada — professional Android work, personal open-source projects, and explorations in media and AI.",
  path: "/work",
});

const order: ProjectKind[] = ["professional", "personal", "exploration"];

// Running number across sections for featured items (01, 02, …).
const featuredIndex = new Map(
  order.flatMap((kind) => projects.filter((p) => p.kind === kind && p.featured)).map((p, i) => [p.slug, i + 1]),
);

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />
      <PageHeader
        eyebrow="Work"
        title={
          <>
            Things I&rsquo;ve built, <em className="italic text-fg-muted">and things I&rsquo;m exploring.</em>
          </>
        }
        intro="Every entry is labelled as professional work, a personal project, or an exploration, so it’s always clear what’s what."
      />

      {order.map((kind, sectionIndex) => {
        const items = projects.filter((p) => p.kind === kind);
        if (!items.length) return null;
        const highlighted = items.filter((p) => p.featured);
        const others = items.filter((p) => !p.featured);
        return (
          <section key={kind} aria-labelledby={`${kind}-heading`} className="container-page pb-24 md:pb-32">
            <div className="grid gap-y-8 border-t border-line pt-6 md:grid-cols-12 md:gap-x-10">
              <div className="md:col-span-3">
                <p className="meta md:sticky md:top-24">
                  <span className="text-fg">0{sectionIndex + 1}</span> — {items.length} {items.length === 1 ? "project" : "projects"}
                </p>
              </div>
              <div className="md:col-span-9">
                <h2 id={`${kind}-heading`} className="font-serif text-4xl tracking-[-0.01em] text-fg md:text-5xl">
                  {kindLabels[kind].label}
                </h2>
                <p className="mt-3 max-w-xl text-fg-muted">{kindLabels[kind].description}</p>
                <div className="mt-14 space-y-20">
                  {highlighted.map((p) => {
                    const n = featuredIndex.get(p.slug) ?? 1;
                    return <FeaturedProject key={p.slug} project={p} index={n} flip={n % 2 === 0} />;
                  })}
                </div>
                {others.length ? (
                  <div className={highlighted.length ? "mt-16" : undefined}>
                    <ProjectList projects={others} showKind={false} />
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
