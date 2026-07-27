const GITHUB_USERNAME = "BryanBonilla";

type RawUser = {
  html_url: string;
  public_repos: number;
  followers: number;
};

type RawRepo = {
  name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  archived: boolean;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
};

export type GitHubStats = {
  profileUrl: string;
  publicRepos: number;
  followers: number;
  topLanguages: { name: string; count: number }[];
  topRepos: {
    name: string;
    url: string;
    description: string | null;
    stars: number;
    language: string | null;
  }[];
};

function authHeaders(): HeadersInit {
  const headers: HeadersInit = { Accept: "application/vnd.github+json" };
  // Optional: set GITHUB_TOKEN in your env to raise the rate limit from
  // 60/hr to 5,000/hr. Not required — with the hourly cache below, the
  // unauthenticated limit is plenty for a personal site.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

/** Fetches a live snapshot of public GitHub activity. Cached for an hour
 * (via Next.js's fetch cache) and returns null on any failure — the UI
 * is expected to degrade gracefully rather than break the page. */
export async function getGitHubStats(): Promise<GitHubStats | null> {
  try {
    const headers = authHeaders();

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
        { headers, next: { revalidate: 3600 } }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) return null;

    const user = (await userRes.json()) as RawUser;
    const repos = (await reposRes.json()) as RawRepo[];

    const activeRepos = repos.filter((r) => !r.fork && !r.archived);

    const languageCounts = new Map<string, number>();
    for (const repo of activeRepos) {
      if (repo.language) {
        languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
      }
    }
    const topLanguages = [...languageCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    const topRepos = [...activeRepos]
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      })
      .slice(0, 3)
      .map((r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description,
        stars: r.stargazers_count,
        language: r.language,
      }));

    return {
      profileUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      topLanguages,
      topRepos,
    };
  } catch {
    return null;
  }
}
