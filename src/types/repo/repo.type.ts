export type OrganizationName = 'perawallet' | 'algorandfoundation' | 'algorand';

export interface Repository {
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
  owner: {
    login: string;
    avatar_url: string;
  };
  updated_at: string;
  pushed_at: string | null;
  created_at: string;
  orgSource: OrganizationName;
}
