import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FavoritesProvider, useFavorites } from "./FavoritesContext";

function TestConsumer() {
  const { favoriteIds, toggle } = useFavorites();
  return (
    <div>
      <span data-testid="count">{favoriteIds.size}</span>
      <button type="button" onClick={() => toggle(1)}>Toggle 1</button>
    </div>
  );
}

describe("FavoritesContext", () => {
  beforeEach(() => localStorage.clear());

  it("toggles favorite and persists", async () => {
    render(
      <FavoritesProvider>
        <TestConsumer />
      </FavoritesProvider>
    );
    expect(screen.getByTestId("count")).toHaveTextContent("0");
    await userEvent.click(screen.getByText("Toggle 1"));
    expect(screen.getByTestId("count")).toHaveTextContent("1");
    expect(localStorage.getItem("algo-explorer-favorites")).toBe("[1]");
  });
});
