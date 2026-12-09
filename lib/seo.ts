import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { activeSocials } from "@/data/socials";
import { skillGroups } from "@/data/skills";
import { experience } from "@/data/experience";
import { absoluteUrl } from "@/lib/utils";

type PageMetaInput = {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  /** Social preview image path; defaults to the site-wide /og.png. */
  image?: string;
};

export const defaultOgImage = { url: "/og.png", width: 1200, height: 630, alt: `${siteConfig.name} — ${siteConfig.jobTitle}` };

/** Consistent per-page metadata: canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({
  title,
  description = siteConfig.description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex,
  image,
}: PageMetaInput): Metadata {
  const ogImage = image ? { ...defaultOgImage, url: image, alt: title ?? defaultOgImage.alt } : defaultOgImage;
  const url = absoluteUrl(path);
  const fullTitle = title ? `${title} — ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.jobTitle}`;
  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [ogImage],
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [siteConfig.url] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
      ...(siteConfig.twitterHandle ? { creator: siteConfig.twitterHandle } : {}),
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

const personId = `${siteConfig.url}/#person`;

export function personJsonLd() {
  const current = experience.find((r) => r.current);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    url: siteConfig.url,
    image: absoluteUrl("/og.png"),
    jobTitle: siteConfig.jobTitle,
    description: siteConfig.description,
    address: { "@type": "PostalAddress", addressCountry: siteConfig.location.countryCode },
    ...(current ? { worksFor: { "@type": "Organization", name: current.company } } : {}),
    knowsAbout: skillGroups.flatMap((g) => g.items),
    sameAs: activeSocials.map((s) => s.url),
    ...(siteConfig.email ? { email: `mailto:${siteConfig.email}` } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": personId },
    inLanguage: "en",
  };
}

export function articleJsonLd(post: {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
}) {
  const url = absoluteUrl(`/writing/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(`/writing/${post.slug}/og.png`),
    keywords: post.tags.join(", "),
    author: { "@id": personId, "@type": "Person", name: siteConfig.name, url: siteConfig.url },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
