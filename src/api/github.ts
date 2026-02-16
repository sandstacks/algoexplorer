import { Octokit } from 'octokit';
import type { OrganizationName, Repository } from "@/types";
import { GITHUB_TOKEN, GH_HEADERS } from "@/config";

const octokit = new Octokit(GITHUB_TOKEN ? { auth: GITHUB_TOKEN } : {});

const ORG_MAP: Record<string, OrganizationName> = {
  perawallet: 'perawallet',
  algorandfoundation: 'algorandfoundation',
  algorand: 'algorand',
};


function toRepo(
  org: OrganizationName,
  data: Awaited<ReturnType<Octokit['request']>>['data']
): Repository {
  const r = data as {
    id: number;
    name: string;
    full_name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    stargazers_count: number;
    forks_count: number;
    open_issues_count: number;
    subscribers_count?: number;
    language: string | null;
    license: { name: string } | null;
    updated_at: string;
    pushed_at: string | null;
    created_at: string;
    owner: { login: string; avatar_url: string };
  };
  return {
    id: r.id,
    name: r.name,
    full_name: r.full_name,
    description: r.description,
    html_url: r.html_url,
    homepage: r.homepage ?? null,
    stargazers_count: r.stargazers_count,
    forks_count: r.forks_count,
    open_issues_count: r.open_issues_count,
    subscribers_count: r.subscribers_count,
    language: r.language,
    license: r.license ?? null,
    owner: r.owner,
    updated_at: r.updated_at,
    pushed_at: r.pushed_at ?? null,
    created_at: r.created_at,
    orgSource: org,
  };
}

export async function fetchOrgRepos(org: OrganizationName): Promise<Repository[]> {
  const { data } = await octokit.request('GET /orgs/{org}/repos', {
    org,
    per_page: 100,
    sort: 'updated',
    headers: GH_HEADERS,
  });
  return (Array.isArray(data) ? data : []).map((repo) => toRepo(org, repo));
}

export async function fetchRepo(owner: string, name: string): Promise<Repository | null> {
  try {
    const { data } = await octokit.request('GET /repos/{owner}/{repo}', {
      owner,
      repo: name,
      headers: GH_HEADERS,
    });
    const orgSource = ORG_MAP[(data.owner as { login: string }).login.toLowerCase()] ?? 'algorand';
    return toRepo(orgSource, data);
  } catch {
    return null;
  }
}

export interface RepoIssue {
  id: number;
  number: number;
  title: string;
  html_url: string;
  state: string;
  created_at: string;
  user: { login: string; avatar_url: string } | null;
}

export async function fetchRepoIssues(
  owner: string,
  repo: string,
  perPage = 10
): Promise<RepoIssue[]> {
  const { data } = await octokit.request('GET /repos/{owner}/{repo}/issues', {
    owner,
    repo,
    per_page: perPage,
    state: 'open',
    headers: GH_HEADERS,
  });
  return (Array.isArray(data) ? data : []).map((i) => ({
    id: i.id,
    number: i.number,
    title: i.title,
    html_url: i.html_url,
    state: i.state,
    created_at: i.created_at,
    user: i.user ? { login: i.user.login, avatar_url: i.user.avatar_url } : null,
  }));
}

export interface RepoRelease {
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string | null;
}

export async function fetchLatestRelease(
  owner: string,
  repo: string
): Promise<RepoRelease | null> {
  try {
    const { data } = await octokit.request(
      'GET /repos/{owner}/{repo}/releases/latest',
      { owner, repo, headers: GH_HEADERS }
    );
    return {
      tag_name: data.tag_name,
      name: data.name ?? null,
      body: data.body ?? null,
      html_url: data.html_url,
      published_at: data.published_at ?? null,
    };
  } catch {
    return null;
  }
}

export async function fetchReadme(owner: string, repo: string): Promise<string | null> {
  try {
    const { data } = await octokit.request('GET /repos/{owner}/{repo}/readme', {
      owner,
      repo,
      headers: GH_HEADERS,
    });
    const content = (data as { content?: string }).content;
    if (!content) return null;
    return atob(content.replace(/\n/g, ''));
  } catch {
    return null;
  }
}
