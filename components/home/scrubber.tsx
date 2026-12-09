"use client";

import { useEffect, useRef } from "react";
import { pad } from "@/lib/utils";

/**
 * A media-timeline motif — a nod to years spent with ExoPlayer, MediaCodec
 * and FFmpeg. The playhead loops through the "chapters" of my work; hovering
 * lets you scrub it. The timecode runs to 00:09:00:00 — nine minutes for nine
 * years. Paused off-screen, static under reduced motion.
 */
const chapters = ["Android", "Architecture", "Media & video", "Multiplatform", "AI"];
const LOOP_MS = 26000;
const FPS = 24;
const TOTAL_SECONDS = 9 * 60;
const RESTING = 0.92;

export function Scrubber() {
  const trackRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const segRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let progress = reduce ? RESTING : 0;
    let scrubbing = false;
    let visible = true;
    let raf = 0;
    let last = performance.now();

    const render = (p: number) => {
      if (headRef.current) headRef.current.style.transform = `translateX(${(p * 100).toFixed(3)}%)`;
      const secs = p * TOTAL_SECONDS;
      const frames = Math.floor((secs % 1) * FPS);
      const s = Math.floor(secs);
      if (tcRef.current) {
        tcRef.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frames)}`;
      }
      const active = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
      segRefs.current.forEach((el, i) => el?.toggleAttribute("data-active", i === active));
      segRefs.current.forEach((el, i) => el?.toggleAttribute("data-played", i < active));
    };

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!scrubbing && visible) {
        progress = (progress + dt / LOOP_MS) % 1;
        render(progress);
      }
      raf = requestAnimationFrame(tick);
    };

    render(progress);
    if (!reduce) raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = performance.now();
    });
    io.observe(track);

    const onMove = (e: PointerEvent) => {
      const rect = track.getBoundingClientRect();
      scrubbing = true;
      progress = Math.min(0.9999, Math.max(0, (e.clientX - rect.left) / rect.width));
      render(progress);
    };
    const onLeave = () => {
      scrubbing = false;
      last = performance.now();
    };
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <figure aria-label="Decorative timeline of the areas I work in" className="select-none">
      <div className="meta flex items-center justify-between pb-3">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-1.5 rounded-full bg-accent animate-pulse-dot" />
          Chapters
        </span>
        <span aria-hidden className="tabular-nums">
          TC <span ref={tcRef} className="text-fg">00:00:00:00</span>
        </span>
      </div>

      <div ref={trackRef} aria-hidden className="relative cursor-ew-resize overflow-hidden border-y border-line py-3">
        {/* Ticks: minor every 8px, major every 64px */}
        <div
          className="h-5 opacity-80"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, var(--line-strong) 0 1px, transparent 1px 64px), repeating-linear-gradient(to right, var(--line) 0 1px, transparent 1px 8px)",
            backgroundSize: "100% 100%, 100% 45%",
            backgroundPosition: "0 0, 0 100%",
            backgroundRepeat: "no-repeat",
          }}
        />
        <ol className="mt-3 grid grid-cols-5 gap-1.5">
          {chapters.map((c, i) => (
            <li
              key={c}
              ref={(el) => {
                segRefs.current[i] = el;
              }}
              className="group/seg"
            >
              <span className="block h-[3px] rounded-full bg-line transition-colors duration-500 group-data-[played]/seg:bg-line-strong group-data-[active]/seg:bg-fg" />
              <span className="meta mt-2 block truncate transition-colors duration-500 group-data-[active]/seg:text-fg">
                <span className="hidden sm:inline">{pad(i + 1)} </span>
                {c}
              </span>
            </li>
          ))}
        </ol>

        {/* Playhead */}
        <div ref={headRef} className="pointer-events-none absolute inset-0 will-change-transform" style={{ transform: "translateX(0%)" }}>
          <div className="absolute inset-y-0 left-0 w-px bg-accent">
            <div className="absolute -left-[3.5px] top-0 size-2 rotate-45 bg-accent" />
          </div>
        </div>
      </div>
    </figure>
  );
}
