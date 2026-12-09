import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { Expertise } from "@/components/home/expertise";
import { SelectedWork } from "@/components/home/selected-work";
import { Beyond } from "@/components/home/beyond";
import { WritingPreview } from "@/components/home/writing-preview";
import { Contact } from "@/components/home/contact";
import { JsonLd } from "@/components/ui/json-ld";
import { personJsonLd, websiteJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[personJsonLd(), websiteJsonLd()]} />
      <Hero />
      <About />
      <Experience />
      <Expertise />
      <SelectedWork />
      <Beyond />
      <WritingPreview />
      <Contact />
    </>
  );
}
