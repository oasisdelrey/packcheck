export interface PackageSearchResult {
  name: string;
  description: string;
  version: string;
  publisher: string;
  keywords: string[];
  score: number;
  date: string;
}

export interface PackageDetail {
  name: string;
  description: string;
  version: string;
  license: string;
  author: string;
  homepage: string;
  repository: string;
  keywords: string[];
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  maintainers: { name: string; email: string }[];
  versions: string[];
  readme: string;
  updatedAt: string;
  createdAt: string;
}

export interface DownloadsInfo {
  total: number;
  daily: { day: string; downloads: number }[];
}

export interface GitHubInfo {
  stars: number;
  forks: number;
  openIssues: number;
  description: string;
}

export interface SizeInfo {
  size: number;
  gzip: number;
}
