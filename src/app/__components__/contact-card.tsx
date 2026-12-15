import { socialLinks } from "@/data/links";
import BrandIcon from "./brand-icon";
import Card from "./card";

export default function ContactCard({ index }: { index: number }) {
  return (
    <Card index={index} className="col-span-full p-7 md:p-10">
      <div className="aurora opacity-30" aria-hidden="true" />
      <div className="flex flex-col gap-8">
        <div>
          <h2
            id="contato"
            className="text-4xl font-semibold tracking-tight [font-variation-settings:'wdth'_118] md:text-6xl"
          >
            Vamos conversar?
          </h2>
          <p className="mt-3 max-w-lg text-text/80">
            Para um projeto, uma vaga ou só trocar ideia, me chame no LinkedIn.
          </p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {socialLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-btn social-${link.brand} flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-semibold backdrop-blur`}
              >
                <BrandIcon brand={link.brand} />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
