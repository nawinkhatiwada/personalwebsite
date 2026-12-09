"use client";

import { motion } from "motion/react";

/** Headline that rises line by line from behind a mask. */
export function HeroTitle({ lines }: { lines: React.ReactNode[] }) {
  return (
    <h1 className="font-serif text-[clamp(3rem,12.2vw,8.75rem)] leading-[0.94] tracking-[-0.03em] text-fg">
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.08 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
