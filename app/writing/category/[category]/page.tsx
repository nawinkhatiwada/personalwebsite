import { Suspense } from "react";
import { RouteFallback } from "@/components/ui/route-fallback";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/writing";
import { getAllPosts } from "@/lib/posts";
import { PageHeader } from "@/components/ui/page-header";
import { PostList } from "@/components/blog/post-list";
import { CategoryNav } from "@/components/blog/category-nav";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/writing/category/[category]">) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  const posts = (await getAllPosts()).filter((p) => p.category === category);
  return pageMetadata({
    title: `${cat.title} — Writing`,
    description: cat.description,
    path: `/writing/category/${cat.id}`,
    // Empty categories exist as routes but shouldn't be indexed.
    noIndex: posts.length === 0,
  });
}

export default function CategoryPage({ params }: PageProps<"/writing/category/[category]">) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <CategoryPageContent params={params} />
    </Suspense>
  );
}

async function CategoryPageContent({ params }: Pick<PageProps<"/writing/category/[category]">, "params">) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const all = await getAllPosts();
  const posts = all.filter((p) => p.category === cat.id);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Writing", path: "/writing" },
          { name: cat.title, path: `/writing/category/${cat.id}` },
        ])}
      />
      <PageHeader eyebrow="Writing · Category" title={cat.title} intro={cat.description} back={{ href: "/writing", label: "All writing" }}>
        <CategoryNav posts={all} active={cat.id} />
      </PageHeader>
      <div className="container-page pb-24">
        {posts.length ? (
          <PostList posts={posts} />
        ) : (
          <p className="border-t border-line pt-8 text-fg-muted">Nothing published in this category yet.</p>
        )}
      </div>
    </>
  );
}
