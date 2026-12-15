import { tools } from "@/data/tools";
import Card from "./card";

const SKILL_ICON_BASE = "https://skillicons.dev/icons?i=";

function Row({ items, reverse = false }: { items: typeof tools; reverse?: boolean }) {
  return (
    <div className="marquee-mask overflow-hidden">
      <ul className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
        {[...items, ...items].map((tool, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="mr-3 flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface-2 py-1.5 pl-1.5 pr-4 text-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG externo, sem otimizador */}
            <img src={`${SKILL_ICON_BASE}${tool.icon}`} alt="" width={24} height={24} className="h-6 w-6 rounded-md" />
            {tool.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StackCard() {
  const half = Math.ceil(tools.length / 2);

  return (
    <Card index={4} tone="amber" className="col-span-2 flex flex-col justify-between gap-6 py-5 md:py-6">
      <h2 className="px-5 text-sm font-normal text-muted md:px-6">Com o que eu trabalho</h2>
      <div className="flex flex-col gap-3">
        <Row items={tools.slice(0, half)} />
        <Row items={tools.slice(half)} reverse />
      </div>
    </Card>
  );
}
