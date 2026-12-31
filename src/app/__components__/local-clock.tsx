"use client";

import { useEffect, useState } from "react";
import { formatLocalClock, type ILocalClockSnapshot } from "./format-local-clock";

/** Hora e data no fuso de quem mantém o site; os dois-pontos piscam. */
export default function LocalClock({ timeZone, initial }: { timeZone: string; initial: ILocalClockSnapshot }) {
  const [clock, setClock] = useState(initial);

  useEffect(() => {
    const refresh = () => setClock(formatLocalClock(timeZone));
    refresh();
    const id = window.setInterval(refresh, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <div suppressHydrationWarning>
      <time
        dateTime={clock.dateTime}
        className="block text-[2.75rem] font-light leading-none tabular-nums tracking-tight text-text [font-variation-settings:'wdth'_112] sm:text-6xl md:text-7xl"
      >
        {clock.hours}
        <span className="clock-colon relative -top-[0.1em] mx-[0.06em]">:</span>
        {clock.minutes}
      </time>
      <p className="mt-2 min-h-5 text-sm first-letter:uppercase text-muted">{clock.date}</p>
    </div>
  );
}
