import type { IGithubProfile } from "@/services/github";
import Card from "./card";

export default function GithubCard({ profile }: { profile: IGithubProfile }) {
  const since = new Date(profile.createdAt).getFullYear();

  return (
    <Card index={3} tone="emerald" className="p-5 md:p-6">
      <a
        href="https://github.com/noriuki"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full flex-col justify-between gap-6"
      >
        <p className="text-sm text-muted">No GitHub desde {since}</p>
        <p>
          <span className="block text-5xl font-semibold tabular-nums tracking-tight text-tone-emerald">
            {profile.publicRepos}
          </span>
          <span className="text-muted">repositórios públicos</span>
        </p>
      </a>
    </Card>
  );
}
