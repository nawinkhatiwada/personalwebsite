"use client";

import { useEffect, useState } from "react";

/** Live local time in a given zone. Renders a neutral placeholder until mounted (no hydration mismatch). */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <time className="tabular-nums text-fg" suppressHydrationWarning>
      {time ?? "--:--"}
    </time>
  );
}
