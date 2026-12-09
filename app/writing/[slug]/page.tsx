import { Suspense } from "react";
import { RouteFallback } from "@/components/ui/route-fallback";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts, getPost, PLACEHOLDER_SLUG } from "@/lib/posts";
import { MDXContent } from "@/lib/mdx";
import { getCategory } from "@/data/writing";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/ui/page-header";
import { JsonLd } from "@/components/ui/json-ld";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  // Static export needs at least one param; the placeholder renders notFound().
  if (!posts.length) return [{ slug: PLACEHOLDER_SLUG }];
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/writing/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated,
    noIndex: post.draft,
    image: `/writing/${post.slug}/og.png`,
  });
}

async function ArticleBody({ source }: { source: string }) {
  return <MDXContent source={source} />;
}

export default function PostPage({ params }: PageProps<"/writing/[slug]">) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <PostPageContent params={params} />
    </Suspense>
  );
}

async function PostPageContent({ params }: Pick<PageProps<"/writing/[slug]">, "params">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const category = getCategory(post.category);
  const posts = await getAllPosts();
  const i = posts.findIndex((p) => p.slug === post.slug);
  const next = posts[i + 1] ?? (i > 0 ? posts[0] : undefined);

  return (
    <article>
      <JsonLd
        data={[
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Writing", path: "/writing" },
            { name: post.title, path: `/writing/${post.slug}` },
          ]),
        ]}
      />
      <PageHeader
        eyebrow={category?.title ?? "Writing"}
        title={post.title}
        intro={post.description}
        back={{ href: "/writing", label: "All writing" }}
      >
        <div className="meta mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5">
          <span>
            By <span className="text-fg">{siteConfig.name}</span>
          </span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated ? <span>Updated {formatDate(post.updated)}</span> : null}
          <span>{post.readingMinutes} min read</span>
          {post.draft ? <span className="rounded-full border border-accent px-2 !text-accent">Draft — not published</span> : null}
        </div>
      </PageHeader>

      <div className="container-page pb-20">
        <div className="grid md:grid-cols-12 md:gap-10">
          <div className="prose-article md:col-span-8 md:col-start-3 lg:col-span-7 lg:col-start-4">
            <ArticleBody source={post.source} />
          </div>
        </div>

        {post.tags.length ? (
          <div className="mt-16 grid md:grid-cols-12 md:gap-10">
            <ul className="flex flex-wrap gap-2 md:col-span-8 md:col-start-3 lg:col-span-7 lg:col-start-4">
              {post.tags.map((t) => (
                <li key={t} className="meta rounded-full border border-line px-2.5 py-1">#{t}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {next ? (
          <Link href={`/writing/${next.slug}`} className="group mt-20 flex items-end justify-between gap-6 border-t border-line py-10">
            <span>
              <span className="meta">Keep reading</span>
              <span className="mt-2 block font-serif text-3xl text-fg md:text-4xl">
                <span className="link-underline">{next.title}</span>
              </span>
            </span>
            <ArrowRight aria-hidden className="mb-2 size-6 shrink-0 text-fg-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg" />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
