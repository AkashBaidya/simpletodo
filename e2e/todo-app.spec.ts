import { test, expect } from "@playwright/test";

test.describe("To-Do List app", () => {
  test("renders the initial list of todos", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Stay on top of what matters today.")).toBeVisible();
    await expect(page.getByRole("listitem").first()).toBeVisible();
  });

  test("input reflects what the user types (controlled input)", async ({ page }) => {
    await page.goto("/");
    const input = page.getByPlaceholder("Add a to-do…");
    await input.fill("Buy groceries");
    await expect(input).toHaveValue("Buy groceries");
  });

  test("adding a todo appends it to the list and clears the input", async ({ page }) => {
    await page.goto("/");
    const listItems = page.getByRole("listitem");
    const before = await listItems.count();

    const input = page.getByPlaceholder("Add a to-do…");
    await input.fill("Buy groceries");
    await page.getByRole("button", { name: "Add" }).click();

    await expect(page.getByText("Buy groceries")).toBeVisible();
    await expect(listItems).toHaveCount(before + 1);
    await expect(input).toHaveValue("");
  });

  test("deleting a todo removes it from the list", async ({ page }) => {
    await page.goto("/");
    const listItems = page.getByRole("listitem");
    const before = await listItems.count();

    const input = page.getByPlaceholder("Add a to-do…");
    await input.fill("Temporary task");
    await page.getByRole("button", { name: "Add" }).click();
    await expect(listItems).toHaveCount(before + 1);

    await page.getByRole("button", { name: 'Delete "Temporary task"' }).click();

    await expect(page.getByText("Temporary task")).not.toBeVisible();
    await expect(listItems).toHaveCount(before);
  });

  test("no console errors during the add/delete flow", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(String(err)));

    await page.goto("/");
    const input = page.getByPlaceholder("Add a to-do…");
    await input.fill("Check console errors");
    await page.getByRole("button", { name: "Add" }).click();
    await page.getByRole("button", { name: 'Delete "Check console errors"' }).click();

    expect(errors).toEqual([]);
  });
});
