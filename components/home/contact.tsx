import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { activeSocials } from "@/data/socials";
import { socialIcons } from "@/components/ui/brand-icons";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact/contact-form";

export function Contact() {
  const channels = [
    ...(siteConfig.email
      ? [{ id: "email", label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, Icon: Mail }]
      : []),
    ...activeSocials.map((s) => ({
      id: s.id,
      label: s.label,
      value: s.handle ? `@${s.handle}` : new URL(s.url).hostname,
      href: s.url,
      Icon: socialIcons[s.id],
    })),
  ];

  return (
    <Section id="contact" index="07" label="Contact">
      <div className="grid gap-14 lg:grid-cols-9 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <h2 id="contact-heading" className="font-serif text-[2.75rem] leading-[1.02] tracking-[-0.02em] text-fg sm:text-6xl lg:text-[3.25rem] xl:text-[3.75rem]">
            Have an interesting idea? <em className="italic text-fg-muted">Let&rsquo;s build something.</em>
          </h2>
          <p className="mt-6 max-w-md text-fg-muted">
            Whether you&rsquo;re hiring, starting something new, or just want to talk Android, media or AI — I&rsquo;d
            like to hear from you.
          </p>

          {channels.length ? (
            <ul className="mt-10 border-t border-line">
              {channels.map(({ id, label, value, href, Icon }) => (
                <li key={id} className="border-b border-line">
                  <a
                    href={href}
                    {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "me noopener noreferrer" })}
                    className="group flex items-center gap-4 py-4"
                  >
                    <Icon aria-hidden className="size-4 text-fg-subtle transition-colors group-hover:text-fg" />
                    <span className="meta w-20">{label}</span>
                    <span className="flex-1 text-fg">{value}</span>
                    <ArrowUpRight aria-hidden className="size-4 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </Reveal>

        {siteConfig.contactFormEndpoint ? (
          <Reveal delay={0.1} className="lg:col-span-5">
            <ContactForm />
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
