import { activeSocials } from "@/data/socials";
import { socialIcons } from "./brand-icons";
import { cn } from "@/lib/utils";

/** Icon row of verified social profiles. Unconfigured profiles are never rendered. */
export function SocialLinks({ className }: { className?: string }) {
  if (activeSocials.length === 0) return null;
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {activeSocials.map((s) => {
        const Icon = socialIcons[s.id];
        return (
          <li key={s.id}>
            <a
              href={s.url}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label={`${s.label}${s.handle ? ` (@${s.handle})` : ""}`}
              className="inline-flex size-9 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-bg-sunken hover:text-fg"
            >
              <Icon className="size-[17px]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
