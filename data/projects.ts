/**
 * Projects & products.
 *
 * Three kinds, always labelled on the site so they are never confused:
 *  - professional: work done for an employer. The product belongs to the
 *    company; entries describe your role only.
 *  - personal:     your own projects and open source (verified on GitHub).
 *  - exploration:  concepts, research and experiments — not shipped products.
 *
 * Links are null unless they are real, public URLs. Null links are not rendered.
 */
export type ProjectKind = "professional" | "personal" | "exploration";

export type ProjectVisual =
  | "growth"
  | "waveform"
  | "filmstrip"
  | "compose"
  | "neural"
  | "sheet"
  | "blueprint"
  | "pin"
  | "branch";

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  /** Company or context, e.g. "Veel". */
  org?: string;
  tagline: string;
  description: string;
  /** Longer paragraphs for the project page. Only facts — no invented metrics. */
  details?: string[];
  role: string;
  status: string;
  stack: string[];
  links: { github?: string | null; live?: string | null };
  visual: ProjectVisual;
  /** Shown on the homepage. */
  featured?: boolean;
  /** Shown on the project page, e.g. ownership or confidentiality notes. */
  note?: string;
};

export const kindLabels: Record<ProjectKind, { label: string; description: string }> = {
  professional: {
    label: "Professional work",
    description:
      "Products I’ve worked on as part of a team. They belong to the companies that build them — I describe my role, never confidential details.",
  },
  personal: {
    label: "Personal & open source",
    description: "Things I’ve built on my own time, mostly public on GitHub.",
  },
  exploration: {
    label: "Explorations",
    description: "Concepts and experiments. Research in progress, not shipped products.",
  },
};

export const projects: Project[] = [
  {
    slug: "veel",
    name: "Veel",
    kind: "professional",
    org: "Veel",
    tagline: "Creator and brand growth platform",
    description:
      "Veel helps creators and brands grow. I work on its Android experience as a Senior Android Developer.",
    details: [
      "Veel is a creator and brand growth platform. As a Senior Android Developer, I work on the Android application alongside the product and engineering teams.",
      "The work centres on modern Android: Kotlin, Jetpack Compose and an architecture that keeps a growing product easy to evolve.",
    ],
    role: "Senior Android Developer",
    status: "Professional work",
    stack: ["Kotlin", "Jetpack Compose", "Android architecture"],
    links: { github: null, live: null },
    visual: "growth",
    featured: true,
    note: "Veel is a product of Veel. This page describes my role only and shares no confidential information.",
  },
  {
    slug: "multilingual-live-streaming",
    name: "Real-time multilingual live streaming",
    kind: "exploration",
    tagline: "One live stream, heard in many languages",
    description:
      "An exploration of live voice translation, multilingual audio delivery and AI-powered lip synchronization.",
    details: [
      "The question behind this exploration: what would it take for someone to go live once and be understood by viewers in their own language, in real time?",
      "It touches several hard problems at once — translating live speech with low latency, producing natural translated voice, delivering multiple language audio tracks alongside a single video stream, and using AI lip synchronization so translated speech still matches the speaker.",
    ],
    role: "Concept & research",
    status: "Exploration",
    stack: ["Real-time translation", "Voice synthesis", "Live streaming", "AI lip-sync"],
    links: { github: null, live: null },
    visual: "waveform",
    featured: true,
    note: "This is a concept and research exploration, not a shipped product.",
  },
  {
    slug: "minitiktok",
    name: "MiniTikTok",
    kind: "personal",
    tagline: "A short-video app for exploring Android media APIs",
    description:
      "A sample short-video app demonstrating Clean Architecture together with ExoPlayer, MediaCodec, FFmpeg and OpenGL.",
    details: [
      "MiniTikTok is a hands-on playground for the media side of Android, built around a short-form video experience.",
      "It brings the main pieces of the Android media stack together in one Clean Architecture codebase: ExoPlayer for playback, MediaCodec for hardware encoding and decoding, FFmpeg for processing, and OpenGL for rendering.",
    ],
    role: "Author",
    status: "Open source",
    stack: ["Kotlin", "Clean Architecture", "ExoPlayer", "MediaCodec", "FFmpeg", "OpenGL"],
    links: { github: "https://github.com/nawinkhatiwada/MiniTikTok", live: null },
    visual: "filmstrip",
    featured: true,
  },
  {
    slug: "compose-boilerplate",
    name: "Compose Boilerplate",
    kind: "personal",
    tagline: "A clean starting point for Compose apps",
    description:
      "A boilerplate for building Android applications with Jetpack Compose and Clean Architecture.",
    details: [
      "Starting a new Android app means making the same structural decisions again and again. This boilerplate captures them once: Jetpack Compose for UI, organised with Clean Architecture.",
    ],
    role: "Author",
    status: "Open source",
    stack: ["Kotlin", "Jetpack Compose", "Clean Architecture"],
    links: { github: "https://github.com/nawinkhatiwada/compose-boilerplate", live: null },
    visual: "compose",
    featured: true,
  },
  {
    slug: "ai-mobile-experiments",
    name: "AI in mobile apps",
    kind: "exploration",
    tagline: "Experiments with AI-powered mobile experiences",
    description:
      "Ongoing experiments with AI inside mobile apps — testing where it genuinely improves the experience.",
    details: [
      "A running set of prototypes exploring how AI can make mobile software more useful, with a particular interest in voice and media.",
    ],
    role: "Experiments",
    status: "Ongoing",
    stack: ["Android", "Kotlin", "AI APIs"],
    links: { github: null, live: null },
    visual: "neural",
    note: "Experiments and prototypes — not published products.",
  },
  {
    slug: "gitup",
    name: "GitUp",
    kind: "personal",
    tagline: "A power-user tool for GitHub",
    description: "A pro tool for working with GitHub.",
    role: "Author",
    status: "Open source",
    stack: ["JavaScript"],
    links: { github: "https://github.com/nawinkhatiwada/GitUp", live: null },
    visual: "branch",
  },
  {
    slug: "topsheet",
    name: "TopSheet",
    kind: "personal",
    tagline: "A top sheet for Android",
    description: "The top-anchored equivalent of Android’s bottom sheet.",
    role: "Author",
    status: "Open source",
    stack: ["Java", "Android"],
    links: { github: "https://github.com/nawinkhatiwada/TopSheet", live: null },
    visual: "sheet",
  },
  {
    slug: "android-mvp-architecture",
    name: "Android MVP Architecture",
    kind: "personal",
    tagline: "A reference for MVP on Android",
    description:
      "A sample project showing MVP architecture on Android, with and without RxJava, Dagger 2 and Kotlin.",
    role: "Author",
    status: "Open source",
    stack: ["Java", "Kotlin", "RxJava", "Dagger 2"],
    links: { github: "https://github.com/nawinkhatiwada/AndroidMVPArchitecture", live: null },
    visual: "blueprint",
  },
  {
    slug: "location-manager",
    name: "LocationManager",
    kind: "personal",
    tagline: "Location, simplified",
    description: "A small Kotlin library that simplifies getting the user’s location on Android.",
    role: "Author",
    status: "Open source",
    stack: ["Kotlin", "Android"],
    links: { github: "https://github.com/nawinkhatiwada/LocationManager", live: null },
    visual: "pin",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
