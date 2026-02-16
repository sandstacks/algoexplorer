import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@/test/utils";
import { RepoCard } from "./RepoCard";
import { mockRepo } from "@/test/mocks";

describe("RepoCard", () => {
  it("renders repo info and toggles favorite", async () => {
    const repo = mockRepo({ name: "my-repo", description: "Desc" });
    render(<RepoCard repo={repo} />);

    expect(screen.getByText("my-repo")).toBeInTheDocument();
    expect(screen.getByText("Desc")).toBeInTheDocument();

    const addBtn = screen.getByRole("button", { name: /add to favorites/i });
    await userEvent.click(addBtn);
    expect(screen.getByRole("button", { name: /remove from favorites/i })).toBeInTheDocument();
  });
});
