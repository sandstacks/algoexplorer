import React from "react";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRepos } from "./useRepos";
import { mockRepo } from "@/test/mocks";

jest.mock("@/api/github", () => ({
  fetchOrgRepos: jest.fn(() =>
    Promise.resolve([
      mockRepo({ id: 1, updated_at: "2024-02-01T00:00:00Z" }),
      mockRepo({ id: 2, updated_at: "2024-01-01T00:00:00Z" }),
    ])
  ),
}));

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe("useRepos", () => {
  it("returns repos sorted by updated_at descending", async () => {
    const { result } = renderHook(() => useRepos(), { wrapper });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    const data = result.current.data!;
    expect(data.length).toBeGreaterThanOrEqual(2);
    expect(data[0].updated_at).toBe("2024-02-01T00:00:00Z");
  });
});
