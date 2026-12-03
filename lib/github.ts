export interface GitHubProfileStats {
  publicRepos: number;
  followers: number;
}

const GITHUB_USER_API = "https://api.github.com/users/Rick7118";

/**
 * Fetches public GitHub repo and follower counts with hourly ISR revalidation and safe fallback.
 */
export async function fetchGitHubProfileStats(): Promise<GitHubProfileStats | null> {
  try {
    const response = await fetch(GITHUB_USER_API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "subhayu-portfolio",
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as {
      public_repos?: unknown;
      followers?: unknown;
    };

    if (
      typeof data.public_repos !== "number" ||
      typeof data.followers !== "number"
    ) {
      return null;
    }

    return {
      publicRepos: data.public_repos,
      followers: data.followers,
    };
  } catch {
    return null;
  }
}
