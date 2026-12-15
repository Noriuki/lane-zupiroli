export interface IGithubProfile {
  publicRepos: number;
  createdAt: string;
  location: string | null;
}

// Dado de enfeite: se a API pública falhar (limite de uso), o bloco só não aparece.
export async function getGithubProfile(username: string): Promise<IGithubProfile | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;

    const data = await res.json();
    return { publicRepos: data.public_repos, createdAt: data.created_at, location: data.location };
  } catch {
    return null;
  }
}
