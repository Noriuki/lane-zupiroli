import { socialLinks } from "@/data/links";
import BrandIcon from "./brand-icon";
import Card from "./card";
import KineticName from "./kinetic-name";

export default function IntroCard() {
  const [github, linkedin] = socialLinks;

  return (
    <Card
      index={0}
      className="col-span-2 flex min-h-[26rem] flex-col justify-between gap-10 p-7 md:p-10 lg:col-span-3 lg:row-span-2"
    >
      <div className="aurora" aria-hidden="true" />
      <p className="w-fit rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-text/90 backdrop-blur">
        Full stack developer
      </p>
      <div>
        <KineticName lines={["Lane", "Zupiroli"]} />
        <p className="mt-6 max-w-xl text-lg text-text/80">
          Desenvolvo aplicações web e mobile de ponta a ponta, da interface ao servidor, com código simples de manter.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-text px-5 py-2.5 font-semibold text-bg transition-transform hover:-translate-y-0.5"
          >
            <BrandIcon brand="linkedin" />
            Falar no LinkedIn
          </a>
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
          >
            <BrandIcon brand="github" />
            Ver o GitHub
          </a>
        </div>
      </div>
    </Card>
  );
}
