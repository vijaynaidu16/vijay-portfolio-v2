import { personalClientConfig } from "@/config/site-client";
import { visitorCountConfig } from "@/config/visitor-count";

export type FooterCount = { value: number; before: string; after: string };

async function getVisitors(key: string): Promise<number | null> {
  try {
    const origin = process.env.TALVESS_ORIGIN ?? "https://talvess.app";
    const response = await fetch(
      new URL("/api/v1/stats/visitors?period=lifetime", origin),
      {
        next: { revalidate: 900 },
        headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) return null;
    const data = (await response.json()) as { data?: { count?: number } };
    const count = data.data?.count;
    return typeof count === "number" && Number.isSafeInteger(count) && count >= 0
      ? count
      : null;
  } catch {
    return null;
  }
}

async function getPublicRepos(): Promise<number> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${personalClientConfig.githubUsername}`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) },
    );
    const { public_repos: count } = (await response.json()) as {
      public_repos?: number;
    };
    return typeof count === "number" ? count : visitorCountConfig.reposFallback;
  } catch {
    return visitorCountConfig.reposFallback;
  }
}

/** Real visitors when analytics is connected, otherwise the real repo count. */
export async function getFooterCount(): Promise<FooterCount> {
  const key = process.env.TALVESS_STATS_KEY;
  const visitors = key ? await getVisitors(key) : null;
  return visitors !== null
    ? { value: visitors, before: "Say hi to", after: "peeps" }
    : { value: await getPublicRepos(), before: "Find me in", after: "public repos" };
}
