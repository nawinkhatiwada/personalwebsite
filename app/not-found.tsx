import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata = { title: "Not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70dvh] flex-col justify-center py-24">
      <p className="meta">Error 404 · TC 00:00:00:00</p>
      <h1 className="mt-6 font-serif text-[clamp(3rem,9vw,7rem)] leading-[0.95] tracking-[-0.03em] text-fg">
        This frame <em className="italic text-fg-muted">was dropped.</em>
      </h1>
      <p className="mt-6 max-w-md text-lg text-fg-muted">The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</p>
      <div className="mt-10">
        <ButtonLink href="/">
          <ArrowLeft aria-hidden className="size-4" /> Back home
        </ButtonLink>
      </div>
    </section>
  );
}
