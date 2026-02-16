import type { Repository } from "@/types";

export function mockRepo(overrides: Partial<Repository> = {}): Repository {
  return {
    id: 1,
    name: "test-repo",
    full_name: "org/test-repo",
    description: "Test description",
    html_url: "https://github.com/org/test-repo",
    homepage: null,
    stargazers_count: 10,
    forks_count: 2,
    open_issues_count: 0,
    language: "TypeScript",
    license: { name: "MIT" },
    owner: { login: "org", avatar_url: "https://github.com/org.png" },
    updated_at: "2024-01-01T00:00:00Z",
    pushed_at: "2024-01-01T00:00:00Z",
    created_at: "2023-01-01T00:00:00Z",
    orgSource: "algorand",
    ...overrides,
  };
}
