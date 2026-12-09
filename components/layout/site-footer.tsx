import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navItems, siteConfig } from "@/data/site";
import { SocialLinks } from "@/components/ui/social-links";
import { ThemeSelect } from "@/components/theme/theme-select";

/** Static export: the year is fixed at build time — it updates on the next deploy. */
function CopyrightYear() {
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-serif text-5xl leading-none tracking-[-0.02em] text-fg sm:text-6xl md:text-7xl">
              {siteConfig.name}
            </p>
            <p className="mt-5 max-w-md text-fg-muted">
              {siteConfig.jobTitle} · {siteConfig.location.label}
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="meta mb-4">Index</p>
            <ul className="space-y-2.5">
              <li><Link href="/" className="link-underline text-fg-muted hover:text-fg">Home</Link></li>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline text-fg-muted hover:text-fg">{item.label}</Link>
                </li>
              ))}
              <li><a href="/writing/rss.xml" className="link-underline text-fg-muted hover:text-fg">RSS</a></li>
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="meta mb-4">Elsewhere</p>
            <SocialLinks className="-ml-2" />
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta">
            © <CopyrightYear /> {siteConfig.name} · {new URL(siteConfig.url).hostname}
          </p>
          <div className="flex items-center gap-4">
            <ThemeSelect />
            <a href="#top" className="meta inline-flex items-center gap-1.5 transition-colors hover:text-fg">
              Back to top <ArrowUp aria-hidden className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
