import React from "react";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@/test/utils";
import { RepoList } from "./RepoList";
import { mockRepo } from "@/test/mocks";

jest.mock("@/api/github", () => ({
  fetchOrgRepos: jest.fn(),
  fetchRepo: jest.fn(),
  fetchRepoIssues: jest.fn(),
  fetchLatestRelease: jest.fn(),
  fetchReadme: jest.fn(),
}));

jest.mock("@/hooks/useRepo/useRepos", () => ({
  useRepos: () => ({
    data: [
      mockRepo({ id: 1, name: "repo-one" }),
      mockRepo({ id: 2, name: "algo-sdk" }),
    ],
    isLoading: false,
    error: null,
  }),
}));

describe("RepoList", () => {
  it("renders repos and filters by search", async () => {
    render(<RepoList />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/explorer/i);
    expect(screen.getByText("repo-one")).toBeInTheDocument();
    expect(screen.getByText("algo-sdk")).toBeInTheDocument();

    await userEvent.type(screen.getByPlaceholderText(/search/i), "algo");
    expect(screen.getByText("algo-sdk")).toBeInTheDocument();
    expect(screen.queryByText("repo-one")).not.toBeInTheDocument();
  });
});
