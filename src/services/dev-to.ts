const DEV_TO_API_BASE = "https://dev.to/api";

export interface IDevToPost {
  id: number;
  url: string;
  title: string;
  description: string;
  published_at: string;
  tag_list: string[];
  cover_image: string | null;
  reading_time_minutes: number;
}

export async function getLatestPosts(username: string, perPage = 3, page = 1): Promise<IDevToPost[]> {
  const params = new URLSearchParams({ username, per_page: String(perPage), page: String(page) });

  const res = await fetch(`${DEV_TO_API_BASE}/articles?${params}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch Dev.to posts");
  }

  return res.json();
}
