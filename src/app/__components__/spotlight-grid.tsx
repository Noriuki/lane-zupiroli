"use client";

import type { PointerEvent, ReactNode } from "react";

/** Grade do bento: passa a posição do cursor só para o bloco sob ele. */
export default function SpotlightGrid({ className = "", children }: { className?: string; children: ReactNode }) {
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const card = (e.target as Element).closest<HTMLElement>(".bento-card");
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - box.left}px`);
    card.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <div onPointerMove={onPointerMove} className={className}>
      {children}
    </div>
  );
}
