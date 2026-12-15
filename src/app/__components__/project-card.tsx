import { ArrowUpRight } from "lucide-react";
import Card, { type Tone } from "./card";

interface IProject {
  name: string;
  description: string;
  url: string;
  stack: string[];
  tone: string;
}

interface IProjectCardProps {
  project: IProject;
  index: number;
  className?: string;
}

export default function ProjectCard({ project, index, className = "" }: IProjectCardProps) {
  return (
    <Card index={index} tone={project.tone as Tone} className={className}>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col gap-4 p-6 md:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight [font-variation-settings:'wdth'_112] group-hover:text-[var(--tone)]">
            {project.name}
          </h3>
          <ArrowUpRight
            aria-hidden="true"
            className="h-6 w-6 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--tone)]"
          />
        </div>
        <p className="flex-1 text-muted">{project.description}</p>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[color-mix(in_srgb,var(--tone)_25%,transparent)] bg-[color-mix(in_srgb,var(--tone)_10%,transparent)] px-3 py-1 text-sm text-text/90"
            >
              {tech}
            </li>
          ))}
        </ul>
        <span className="sr-only">Abre o código no GitHub em nova aba</span>
      </a>
    </Card>
  );
}
