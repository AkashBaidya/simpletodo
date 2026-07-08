import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { TodoApp } from "@/components/todo-app";

describe("TodoApp", () => {
  it("renders a non-empty initial list of todos", () => {
    render(<TodoApp />);
    const count = screen.getAllByRole("listitem").length;
    expect(count).toBeGreaterThan(0);
  });

  it("adds a new todo through the AddTodo input and clears the field", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const before = screen.getAllByRole("listitem").length;

    const input = screen.getByPlaceholderText("Add a to-do…");
    await user.type(input, "Write more tests");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(screen.getByText("Write more tests")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(before + 1);
    expect(input).toHaveValue("");
  });

  it("removes a todo when its delete button is clicked", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const before = screen.getAllByRole("listitem").length;
    const firstItemText = screen.getAllByRole("listitem")[0].textContent;

    const deleteButtons = screen.getAllByRole("button", { name: /delete/i });
    await user.click(deleteButtons[0]);

    expect(screen.getAllByRole("listitem")).toHaveLength(before - 1);
    if (firstItemText) {
      expect(screen.queryByText(firstItemText)).not.toBeInTheDocument();
    }
  });
});
