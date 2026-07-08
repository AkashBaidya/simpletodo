import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { AddTodo } from "@/components/add-todo";

describe("AddTodo", () => {
  it("renders an empty input by default", () => {
    render(<AddTodo handleAddTodo={vi.fn()} />);
    expect(screen.getByPlaceholderText("Add a to-do…")).toHaveValue("");
  });

  it("reflects typed text in the (controlled) input", async () => {
    const user = userEvent.setup();
    render(<AddTodo handleAddTodo={vi.fn()} />);

    const input = screen.getByPlaceholderText("Add a to-do…");
    await user.type(input, "Buy groceries");

    expect(input).toHaveValue("Buy groceries");
  });

  it("calls handleAddTodo with the typed text when Add is clicked", async () => {
    const user = userEvent.setup();
    const handleAddTodo = vi.fn();
    render(<AddTodo handleAddTodo={handleAddTodo} />);

    const input = screen.getByPlaceholderText("Add a to-do…");
    await user.type(input, "Buy groceries");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(handleAddTodo).toHaveBeenCalledTimes(1);
    expect(handleAddTodo).toHaveBeenCalledWith("Buy groceries");
  });

  it("clears the input after adding", async () => {
    const user = userEvent.setup();
    render(<AddTodo handleAddTodo={vi.fn()} />);

    const input = screen.getByPlaceholderText("Add a to-do…");
    await user.type(input, "Buy groceries");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(input).toHaveValue("");
  });
});
