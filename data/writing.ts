/**
 * Blog categories. A post's `category` frontmatter must match an `id` here.
 * Add or rename categories freely — category pages are generated from this list.
 */
export type Category = { id: string; title: string; description: string };

export const categories: Category[] = [
  { id: "android", title: "Android", description: "Building native Android apps — platform APIs, performance and craft." },
  { id: "kotlin", title: "Kotlin & Compose", description: "Kotlin, coroutines, Jetpack Compose and Kotlin Multiplatform." },
  { id: "architecture", title: "Architecture", description: "Structuring software so it stays easy to change." },
  { id: "media", title: "Media engineering", description: "Video, audio, codecs and rendering on mobile." },
  { id: "ai", title: "AI", description: "AI in real products and applications." },
  { id: "building", title: "Building products", description: "Lessons from taking software from idea to people’s hands." },
  { id: "notes", title: "Notes", description: "Short experiments, opinions and things learned along the way." },
];

export function getCategory(id: string) {
  return categories.find((c) => c.id === id);
}
