import React from "react";
import { screen, render } from "@testing-library/react";
import { Routes, Route, MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FavoritesProvider } from "@/context";
import { RepoDetail } from "./RepoDetail";
import { mockRepo } from "@/test/mocks";

jest.mock("@/api/github", () => ({
  fetchOrgRepos: jest.fn(),
  fetchRepo: jest.fn(),
  fetchRepoIssues: jest.fn(),
  fetchLatestRelease: jest.fn(),
  fetchReadme: jest.fn(),
}));

jest.mock("react-markdown", () => ({ __esModule: true, default: ({ children }: { children?: React.ReactNode }) => <>{children}</> }));

jest.mock("@/hooks/useRepoDetail/useRepoDetail", () => ({
  useRepo: () => ({
    data: mockRepo({
      name: "detail-repo",
      description: "Detail page repo",
      html_url: "https://github.com/org/detail-repo",
    }),
    isLoading: false,
    error: null,
  }),
  useRepoIssues: () => ({ data: [], isLoading: false }),
  useRepoRelease: () => ({ data: null, isLoading: false }),
  useRepoReadme: () => ({ data: null, isLoading: false }),
}));

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

describe("RepoDetail", () => {
  it("renders repo and link to GitHub", () => {
    render(
      <QueryClientProvider client={queryClient}>
        <FavoritesProvider>
          <MemoryRouter initialEntries={["/repo/org/detail-repo"]}>
            <Routes>
              <Route path="/repo/:owner/:name" element={<RepoDetail />} />
            </Routes>
          </MemoryRouter>
        </FavoritesProvider>
      </QueryClientProvider>
    );
    expect(screen.getByText("detail-repo")).toBeInTheDocument();
    expect(screen.getByText("Detail page repo")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view source/i })).toHaveAttribute("href", "https://github.com/org/detail-repo");
  });
});
