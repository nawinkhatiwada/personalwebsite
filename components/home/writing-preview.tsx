import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/posts";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button-link";
import { PostList } from "@/components/blog/post-list";
import { WritingEmpty } from "@/components/blog/writing-empty";

export async function WritingPreview() {
  const posts = (await getAllPosts()).slice(0, 3);
  return (
    <Section
      id="writing"
      index="06"
      label="Writing"
      title="Thoughts & notes."
      intro="Android, Kotlin and Compose, software architecture, AI in real products, and lessons from building software."
    >
      {posts.length ? (
        <>
          <PostList posts={posts} />
          <div className="mt-10">
            <ButtonLink href="/writing" variant="secondary">
              All writing
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>
        </>
      ) : (
        <WritingEmpty />
      )}
    </Section>
  );
}
