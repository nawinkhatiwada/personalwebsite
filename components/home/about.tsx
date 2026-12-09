import { siteConfig } from "@/data/site";
import { experience } from "@/data/experience";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  const current = experience.find((r) => r.current);
  const facts = [
    { term: "Based in", value: siteConfig.location.label },
    { term: "Experience", value: `${siteConfig.yearsOfExperience} years` },
    { term: "Focus", value: "Android · Kotlin · AI" },
    ...(current ? [{ term: "Currently", value: `${current.role}, ${current.company}` }] : []),
  ];

  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={
        <>
          Software that feels effortless <em className="italic text-fg-muted">is never</em> effortless to build.
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-9 lg:gap-10">
        <Reveal className="space-y-5 text-[1.0625rem] leading-[1.75] text-fg-muted lg:col-span-6">
          <p>
            <span className="text-fg">
              I&rsquo;ve spent more than nine years building software professionally, most of it on Android.
            </span>{" "}
            I like the platform&rsquo;s constraints — limited memory, unreliable networks, thousands of devices — and the
            craft it takes to make an app feel fast and dependable inside them.
          </p>
          <p>
            I care about the parts of an app people never see: clear boundaries between layers, state that is easy to
            follow, and code the next engineer can change with confidence. Clean Architecture, MVVM and modular
            codebases aren&rsquo;t rituals to me — they&rsquo;re how a product stays easy to evolve as it grows.
          </p>
          <p>
            A lot of my work has lived close to media — ExoPlayer, MediaCodec, FFmpeg and OpenGL — where a dropped frame
            is a bug you can see. Today I&rsquo;m especially curious about what AI makes possible in mobile products:
            real-time translation, voice, and smarter media experiences.
          </p>
          <p>
            More and more, I&rsquo;m interested in the whole arc of a product, not just the code — the problem, the
            people it&rsquo;s for, and getting it into their hands.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <dl className="divide-y divide-line border-y border-line">
            {facts.map((f) => (
              <div key={f.term} className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="meta">{f.term}</dt>
                <dd className="text-right text-[0.9375rem] text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
