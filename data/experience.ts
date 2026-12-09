/**
 * Professional experience.
 *
 * Dates, company URLs and summaries are intentionally null until you fill
 * them in — nothing here is invented. Fields that are null are simply not
 * rendered.
 *
 * Dates use "YYYY" or "YYYY-MM".
 */
export type Role = {
  company: string;
  role: string;
  companyUrl: string | null;
  start: string | null;
  end: string | null;
  /** Marks the role as ongoing ("Present"). */
  current: boolean;
  summary: string | null;
  highlights: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "Veel",
    role: "Senior Android Developer",
    companyUrl: null,
    start: null,
    end: null,
    current: true, // ← set to false if this is no longer your current role
    summary: null,
    highlights: [
      "Android application development and product engineering.",
      "Modern Android architecture built with Kotlin and Jetpack Compose.",
      "Close collaboration with product and engineering teams.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Android architecture"],
  },
  {
    company: "Evolve",
    role: "Senior Software Engineer",
    companyUrl: null,
    start: null,
    end: null,
    current: false,
    summary: null,
    highlights: [
      "Mobile application development.",
      "Engineering and architecture contributions.",
    ],
    stack: [], // ← add the technologies you used at Evolve
  },
];
