/**
 * Social profiles.
 *
 * Only profiles with a non-null `url` are rendered. A profile is set here only
 * once it has been verified as yours:
 *
 *  - GitHub — verified: github.com/nawinkhatiwada (display name "Nabin
 *    Khatiwada"; the account your local repositories push from).
 *  - LinkedIn, Instagram, Facebook, X — not found / not verifiable via public
 *    search. Paste your profile URLs below to enable them.
 */
export type SocialId = "github" | "linkedin" | "instagram" | "facebook" | "x";

export type SocialLink = {
  id: SocialId;
  label: string;
  url: string | null;
  handle?: string;
};

export const socials: SocialLink[] = [
  { id: "github", label: "GitHub", url: "https://github.com/nawinkhatiwada", handle: "nawinkhatiwada" },
  { id: "linkedin", label: "LinkedIn", url: null },
  { id: "instagram", label: "Instagram", url: null },
  { id: "facebook", label: "Facebook", url: null },
  { id: "x", label: "X", url: null },
];

export const activeSocials = socials.filter(
  (s): s is SocialLink & { url: string } => typeof s.url === "string" && s.url.length > 0,
);
