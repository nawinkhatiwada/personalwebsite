/**
 * Central site configuration.
 * Everything personal lives in /data so the UI never needs to change when
 * your role, focus, or links change.
 */
export const siteConfig = {
  name: "Nabin Khatiwada",
  firstName: "Nabin",
  initials: "NK",
  url: "https://nabinkhatiwada.com.np",
  locale: "en_US",

  /** Shown in the hero and used as the default SEO title suffix. */
  jobTitle: "Senior Software Engineer",
  specialty: "Android",
  headline:
    "Senior Software Engineer building mobile experiences, exploring AI, and turning ideas into products.",
  description:
    "Nabin Khatiwada is a Senior Software Engineer based in Nepal with more than 9 years of experience, specializing in Android, Kotlin, Jetpack Compose and media technologies, and exploring how AI can make software better.",

  yearsOfExperience: "9+",
  location: {
    label: "Nepal",
    countryCode: "NP",
    /** Used for the live local-time readout in the hero. */
    timeZone: "Asia/Kathmandu",
  },

  /** One line, shown in the hero. Update whenever your focus changes. */
  currentFocus: "Building Android apps at Veel and exploring AI-powered product experiences.",

  /**
   * Public contact email — shown in the Contact section and in Person
   * structured data. Set to null to hide it everywhere.
   */
  email: "nawin.khatiwada@gmail.com" as string | null,

  /**
   * Contact form delivery. The site is static (GitHub Pages), so the form posts
   * directly to FormSubmit (https://formsubmit.co), which emails you the message.
   * The first submission sends an activation email to this address — click the
   * link once and every message after that is delivered.
   * After activating, FormSubmit gives you a random alias; you can replace the
   * email in this URL with it to keep the address out of the page source.
   * Set to null to hide the form and show only the direct links.
   */
  contactFormEndpoint: "https://formsubmit.co/ajax/nawin.khatiwada@gmail.com" as string | null,

  /** Optional X/Twitter handle for card attribution, e.g. "@nabin". */
  twitterHandle: null as string | null,

  keywords: [
    "Nabin Khatiwada",
    "Senior Software Engineer",
    "Android Developer",
    "Kotlin",
    "Jetpack Compose",
    "Kotlin Multiplatform",
    "Android architecture",
    "ExoPlayer",
    "Media engineering",
    "AI applications",
    "Nepal",
  ],
} as const;

export const navItems = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/#contact" },
] as const;
