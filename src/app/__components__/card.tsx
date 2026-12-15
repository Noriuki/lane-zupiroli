import type { CSSProperties, ReactNode } from "react";

export type Tone = "violet" | "blue" | "pink" | "amber" | "emerald" | "cyan";

interface ICardProps {
  index: number;
  tone?: Tone;
  glow?: boolean;
  className?: string;
  children: ReactNode;
}

export default function Card({ index, tone = "violet", glow = false, className = "", children }: ICardProps) {
  return (
    <div
      className={`bento-card card-in ${glow ? "glow-on" : ""} ${className}`}
      style={{ "--i": index, "--tone": `var(--tone-${tone})` } as CSSProperties}
    >
      {children}
    </div>
  );
}
