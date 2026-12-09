/** Technical expertise, grouped. Every item reflects real, hands-on experience. */
export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "android",
    title: "Android",
    blurb: "Native apps, end to end.",
    items: ["Kotlin", "Java", "Android SDK", "Jetpack Compose", "Architecture Components", "Coroutines", "Flow"],
  },
  {
    id: "architecture",
    title: "Architecture",
    blurb: "Codebases that stay easy to change.",
    items: ["Clean Architecture", "MVVM", "Modularization", "SOLID", "Design patterns"],
  },
  {
    id: "media",
    title: "Media & Video",
    blurb: "Playback, encoding, processing and rendering.",
    items: ["ExoPlayer", "MediaCodec", "FFmpeg", "OpenGL"],
  },
  {
    id: "multiplatform",
    title: "Multiplatform",
    blurb: "Sharing Kotlin beyond Android.",
    items: ["Kotlin Multiplatform", "Compose Multiplatform"],
  },
  {
    id: "infrastructure",
    title: "Backend & Infrastructure",
    blurb: "The plumbing that connects and ships apps.",
    items: ["REST APIs", "Firebase", "Gradle", "Git", "CI/CD"],
  },
  {
    id: "emerging",
    title: "Emerging technologies",
    blurb: "Where my curiosity is spent right now.",
    items: ["Artificial intelligence", "AI-powered applications", "Real-time translation", "Voice & media technologies"],
  },
];
