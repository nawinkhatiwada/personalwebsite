import { ArrowDownRight, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";
import { SocialLinks } from "@/components/ui/social-links";
import { Reveal } from "@/components/ui/reveal";
import { HeroTitle } from "./hero-title";
import { LocalTime } from "./local-time";
import { Scrubber } from "./scrubber";

export function Hero() {
  return (
    <section aria-label="Introduction" className="container-page pt-10 pb-8 md:pt-16">
      <Reveal y={6} className="meta flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2.5">
          <span className="text-fg">{siteConfig.jobTitle}</span>
          <span aria-hidden className="h-px w-4 bg-line-strong" />
          <span>{siteConfig.specialty} · {siteConfig.yearsOfExperience} years</span>
        </p>
        <p className="flex items-center gap-2">
          <span>{siteConfig.location.label}</span>
          <span aria-hidden>·</span>
          <LocalTime timeZone={siteConfig.location.timeZone} />
          <span>NPT</span>
        </p>
      </Reveal>

      <div className="mt-16 md:mt-24">
        <HeroTitle
          lines={[
            <span key="l1">Hi, I&rsquo;m</span>,
            <span key="l2">
              <em className="italic">Nabin</em> Khatiwada<span className="text-accent">.</span>
            </span>,
          ]}
        />
      </div>

      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:items-end">
        <Reveal delay={0.35} className="md:col-span-7">
          <p className="max-w-[30ch] text-[1.375rem] leading-[1.35] tracking-[-0.01em] text-fg sm:text-2xl md:text-[1.75rem]">
            {siteConfig.headline}
          </p>
        </Reveal>

        <Reveal delay={0.45} className="md:col-span-5 md:col-start-8">
          <div className="border-l border-line pl-5">
            <p className="meta">Currently</p>
            <p className="mt-1.5 max-w-sm text-fg-muted">{siteConfig.currentFocus}</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#work">
              View my work
              <ArrowDownRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </ButtonLink>
            <ButtonLink href="/#contact" variant="secondary">
              Let&rsquo;s connect
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
            <SocialLinks className="ml-1" />
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.6} className="mt-20 md:mt-28">
        <Scrubber />
      </Reveal>
    </section>
  );
}
