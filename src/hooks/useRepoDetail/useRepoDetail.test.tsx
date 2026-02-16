import React from "react";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRepo } from "./useRepoDetail";
import { mockRepo } from "@/test/mocks";

jest.mock("@/api/github", () => ({
  fetchRepo: jest.fn(() => Promise.resolve(mockRepo({ name: "fetched-repo" }))),
}));

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe("useRepo", () => {
  it("fetches repo when owner and name are set", async () => {
    const { result } = renderHook(() => useRepo("org", "repo-name"), { wrapper });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.name).toBe("fetched-repo");
  });

  it("does not run when owner is missing", () => {
    const { result } = renderHook(() => useRepo(undefined, "repo"), { wrapper });
    expect(result.current.isFetching).toBe(false);
    expect(result.current.data).toBeUndefined();
  });
});
