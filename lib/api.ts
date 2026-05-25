import {
  PackageSearchResult,
  PackageDetail,
  DownloadsInfo,
  GitHubInfo,
  SizeInfo,
} from "./types";

export async function searchPackages(q: string): Promise<PackageSearchResult[]> {
  const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
  if (!res.ok) throw new Error("Search failed");
  const data = await res.json();
  return data.results;
}

export async function getPackageDetail(name: string): Promise<PackageDetail> {
  const res = await fetch(`/api/package?name=${encodeURIComponent(name)}`);
  if (!res.ok) {
    if (res.status === 404) throw new Error("Package not found");
    throw new Error("Failed to load package details");
  }
  return res.json();
}

export async function getDownloads(name: string): Promise<DownloadsInfo | null> {
  try {
    const res = await fetch(`/api/downloads?name=${encodeURIComponent(name)}`);
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function estimateSize(name: string): Promise<SizeInfo | null> {
  try {
    const res = await fetch(`/api/unpack?name=${encodeURIComponent(name)}`);
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getGitHubInfo(name: string): Promise<GitHubInfo | null> {
  try {
    const detail = await getPackageDetail(name);
    const repo = detail.repository || "";
    // Extract owner/repo from GitHub URL
    const match = repo.match(/github\.com[\/:]([^\/]+)\/([^\/\.]+)/);
    if (!match) return null;

    const res = await fetch(
      `https://api.github.com/repos/${match[1]}/${match[2]}`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
        },
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      stars: data.stargazers_count ?? 0,
      forks: data.forks_count ?? 0,
      openIssues: data.open_issues_count ?? 0,
      description: data.description ?? "",
    };
  } catch {
    return null;
  }
}
