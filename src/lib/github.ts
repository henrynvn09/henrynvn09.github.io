import { getCollection, type CollectionEntry } from 'astro:content';
import fallbackData from '../data/github-fallback.json';

export const GITHUB_USERNAME = 'henrynvn09';

export interface GitHubProfile {
  login: string;
  name: string;
  bio: string;
  avatar_url: string;
  html_url: string;
  location: string;
  public_repos: number;
}

export interface GitHubRepoRaw {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  topics: string[];
  homepage: string | null;
  html_url: string;
  pushed_at: string;
  archived: boolean;
}

export interface ProjectItem {
  repo: string;
  title: string;
  description: string;
  language: string | null;
  stars: number;
  forks: number;
  fork: boolean;
  archived: boolean;
  featured: boolean;
  order: number;
  tags: string[];
  githubUrl: string;
  demoUrl: string | null;
  pushedAt: string;
  hasWriteup: boolean;
  writeupUrl: string | null;
  entry?: CollectionEntry<'projects'>;
}

const DEFAULT_HIDDEN_REPOS = new Set([
  'henrynvn09',
  'henrynvn09.github.io',
  'Folderv1',
  'codepath-prework',
  'boilerplate-project-urlshortener',
  'boilerplate-project-headerparser',
  'boilerplate-project-timestamp',
  'boilerplate-project-exercisetracker',
  'boilerplate-project-filemetadata',
]);

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Go: '#00add8',
  Swift: '#f05138',
  Kotlin: '#a97bff',
  Dart: '#00b4ab',
  Python: '#3572a5',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Lua: '#000080',
  Shell: '#89e051',
  Verilog: '#b2b7f8',
  CSS: '#663399',
  HTML: '#e34c26',
  Rust: '#dea584',
};

let profilePromise: Promise<GitHubProfile> | null = null;
let reposPromise: Promise<GitHubRepoRaw[]> | null = null;

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'henrynvn09-github-io-build',
  };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function getGitHubProfile(): Promise<GitHubProfile> {
  if (!profilePromise) {
    profilePromise = (async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          headers: getAuthHeaders(),
        });
        if (!res.ok) throw new Error(`GitHub profile API returned ${res.status}`);
        const data = await res.json();
        return {
          login: data.login ?? fallbackData.profile.login,
          name: data.name ?? fallbackData.profile.name,
          bio: data.bio ?? fallbackData.profile.bio,
          avatar_url: data.avatar_url ?? fallbackData.profile.avatar_url,
          html_url: data.html_url ?? fallbackData.profile.html_url,
          location: data.location ?? fallbackData.profile.location,
          public_repos: data.public_repos ?? fallbackData.profile.public_repos,
        };
      } catch {
        return fallbackData.profile;
      }
    })();
  }
  return profilePromise;
}

async function fetchGitHubRepos(): Promise<GitHubRepoRaw[]> {
  if (!reposPromise) {
    reposPromise = (async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
          { headers: getAuthHeaders() }
        );
        if (!res.ok) throw new Error(`GitHub repos API returned ${res.status}`);
        const data = (await res.json()) as GitHubRepoRaw[];
        if (!Array.isArray(data) || data.length === 0) {
          return fallbackData.repos as GitHubRepoRaw[];
        }
        return data;
      } catch {
        return fallbackData.repos as GitHubRepoRaw[];
      }
    })();
  }
  return reposPromise;
}

function normalizeUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
}

export async function getProjects(): Promise<ProjectItem[]> {
  const [rawRepos, overrideEntries] = await Promise.all([
    fetchGitHubRepos(),
    getCollection('projects'),
  ]);

  const overrideMap = new Map(
    overrideEntries.map((entry) => [entry.data.repo.toLowerCase(), entry])
  );

  const items: ProjectItem[] = [];

  for (const repo of rawRepos) {
    const override = overrideMap.get(repo.name.toLowerCase());

    // Respect explicit hidden flag or default noise list (unless explicitly featured)
    if (override?.data.hidden) continue;
    if (!override && DEFAULT_HIDDEN_REPOS.has(repo.name)) continue;

    // Skip untouched forks unless explicitly opted in via a project override
    if (repo.fork && !override?.data.includeFork) continue;

    const mergedTags = Array.from(
      new Set([
        ...(override?.data.tags ?? []),
        ...(repo.topics ?? []),
      ])
    );

    const hasWriteup = Boolean(override?.body && override.body.trim().length > 0);

    items.push({
      repo: repo.name,
      title: override?.data.title ?? repo.name,
      description:
        override?.data.summary ??
        repo.description?.trim() ??
        'Personal engineering project on GitHub.',
      language: repo.language,
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      fork: repo.fork,
      archived: repo.archived,
      featured: override?.data.featured ?? false,
      order: override?.data.order ?? 100,
      tags: mergedTags,
      githubUrl: repo.html_url,
      demoUrl: normalizeUrl(override?.data.demoUrl ?? repo.homepage),
      pushedAt: repo.pushed_at,
      hasWriteup,
      writeupUrl: hasWriteup ? `/projects/${repo.name}` : null,
      entry: override,
    });
  }

  return items.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.order !== b.order) return a.order - b.order;
    if (a.archived !== b.archived) return a.archived ? 1 : -1;
    return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
  });
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}
