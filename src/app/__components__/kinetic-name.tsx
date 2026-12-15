"use client";

import { useEffect, useRef } from "react";

const RADIUS_PX = 220;
const REST = { wght: 700, wdth: 100 };
const PEAK = { wght: 900, wdth: 125 };

function settings(wght: number, wdth: number) {
  return `"wght" ${Math.round(wght)}, "wdth" ${Math.round(wdth)}`;
}

/** Nome em fonte variável: as letras perto do cursor ficam mais pesadas e largas. */
export default function KineticName({ lines }: { lines: string[] }) {
  const rootRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>(".kinetic-letter"));
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const letter of letters) {
          const box = letter.getBoundingClientRect();
          const distance = Math.hypot(e.clientX - (box.left + box.width / 2), e.clientY - (box.top + box.height / 2));
          const t = Math.max(0, 1 - distance / RADIUS_PX);
          letter.style.fontVariationSettings = settings(
            REST.wght + (PEAK.wght - REST.wght) * t,
            REST.wdth + (PEAK.wdth - REST.wdth) * t,
          );
        }
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      for (const letter of letters) letter.style.fontVariationSettings = "";
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <h1
      ref={rootRef}
      aria-label={lines.join(" ")}
      className="text-[clamp(4rem,15vw,9.5rem)] leading-[0.9] tracking-tight"
    >
      {lines.map((line) => (
        <span key={line} aria-hidden="true" className="block whitespace-nowrap">
          {Array.from(line).map((char, i) => (
            <span key={i} className="kinetic-letter">
              {char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
