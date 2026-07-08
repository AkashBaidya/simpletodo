import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { TodoList } from "@/components/todo-list";
import type { Todo } from "@/lib/types";

const todos: Todo[] = [
  { id: "1", task: "Buy milk" },
  { id: "2", task: "Walk the dog" },
];

describe("TodoList", () => {
  it("renders each todo's task text", () => {
    render(<TodoList todos={todos} handleDeleteTodo={vi.fn()} />);

    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.getByText("Walk the dog")).toBeInTheDocument();
  });

  it("shows the todo count", () => {
    render(<TodoList todos={todos} handleDeleteTodo={vi.fn()} />);
    expect(screen.getByText("2 to-dos")).toBeInTheDocument();
  });

  it("shows the empty state when there are no todos", () => {
    render(<TodoList todos={[]} handleDeleteTodo={vi.fn()} />);
    expect(screen.getByText("All clear!")).toBeInTheDocument();
    expect(screen.getByText("0 to-dos")).toBeInTheDocument();
  });

  it("calls handleDeleteTodo with the correct id when a delete button is clicked", async () => {
    const user = userEvent.setup();
    const handleDeleteTodo = vi.fn();
    render(<TodoList todos={todos} handleDeleteTodo={handleDeleteTodo} />);

    await user.click(screen.getByRole("button", { name: /delete "walk the dog"/i }));

    expect(handleDeleteTodo).toHaveBeenCalledTimes(1);
    expect(handleDeleteTodo).toHaveBeenCalledWith("2");
  });
});
