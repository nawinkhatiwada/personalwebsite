import { ImageResponse } from "next/og";
import { getAllPosts, getPost, PLACEHOLDER_SLUG } from "@/lib/posts";
import { getCategory } from "@/data/writing";
import { siteConfig } from "@/data/site";
import { formatDate } from "@/lib/utils";
import { og, ogFonts, OgFrame } from "@/lib/og";

export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export async function generateStaticParams() {
  const posts = await getAllPosts();
  if (!posts.length) return [{ slug: PLACEHOLDER_SLUG }];
  return posts.map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  const title = post?.title ?? "Writing";
  return new ImageResponse(
    (
      <OgFrame
        eyebrow={post ? `${getCategory(post.category)?.title ?? "Writing"} · ${formatDate(post.date)}` : "Writing"}
        footer={siteConfig.name}
      >
        <div style={{ display: "flex", fontFamily: "Serif", fontSize: title.length > 48 ? 80 : 100, lineHeight: 1.02, letterSpacing: -2, maxWidth: 1050 }}>
          {title}
        </div>
        {post ? (
          <div style={{ display: "flex", marginTop: 26, fontSize: 28, color: og.muted, maxWidth: 950, lineHeight: 1.4 }}>
            {post.description.length > 140 ? `${post.description.slice(0, 137)}…` : post.description}
          </div>
        ) : null}
      </OgFrame>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
