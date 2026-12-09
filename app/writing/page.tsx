import { getAllPosts } from "@/lib/posts";
import { PageHeader } from "@/components/ui/page-header";
import { PostList } from "@/components/blog/post-list";
import { CategoryNav } from "@/components/blog/category-nav";
import { WritingEmpty } from "@/components/blog/writing-empty";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Writing",
  description:
    "Articles and notes by Nabin Khatiwada on Android, Kotlin and Jetpack Compose, software architecture, media engineering and AI.",
  path: "/writing",
});

export default async function WritingPage() {
  const posts = await getAllPosts();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Writing", path: "/writing" }])} />
      <PageHeader
        eyebrow="Writing"
        title={
          <>
            Thoughts &amp; notes <em className="italic text-fg-muted">on building software.</em>
          </>
        }
        intro="Android, Kotlin and Compose, architecture, media, AI, and lessons from taking products from idea to release."
      >
        <CategoryNav posts={posts} />
      </PageHeader>
      <div className="container-page pb-24">{posts.length ? <PostList posts={posts} /> : <WritingEmpty />}</div>
    </>
  );
}
