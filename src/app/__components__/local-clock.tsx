"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

/** Hora e data no fuso de quem mantém o site; os dois-pontos piscam. */
export default function LocalClock({ timeZone }: { timeZone: string }) {
  // Uma string só, para o snapshot ser estável entre leituras.
  const snapshot = useSyncExternalStore(
    subscribe,
    () => {
      const now = Date.now();
      const time = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone }).format(now);
      const date = new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone,
      }).format(now);
      return `${time}|${date}`;
    },
    () => null,
  );
  const [time, date] = (snapshot ?? "--:--|").split("|");
  const [hours, minutes] = time.split(":");

  return (
    <div suppressHydrationWarning>
      <time className="block text-[2.75rem] font-light leading-none tabular-nums tracking-tight [font-variation-settings:'wdth'_112] sm:text-6xl md:text-7xl">
        {hours}
        <span className="clock-colon relative -top-[0.1em] mx-[0.06em]">:</span>
        {minutes}
      </time>
      <p className="mt-2 min-h-5 text-sm first-letter:uppercase text-muted">{date}</p>
    </div>
  );
}
