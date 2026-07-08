# IKIM Code Challenge React.js - Template

A "Simple To-Do List" built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui**.

This is the **completed** version of the template: every `// * Task N` placeholder
has been implemented, and the input-field bug has been fixed.

## Getting started

```bash
nvm use         # If you have Node.js installed via nvm, this will switch to the correct version.
npm install     # Install dependencies
npm run dev     # Start the development server
```

Then open http://localhost:3000.

## Tasks

All tasks below are complete. Each placeholder is marked with `// * Task N: Starts here`
… `// * Task N: Ends here` comments; the full task descriptions are in the respective slides.

| Task | Goal | File | Marker | Status |
| ---- | ---- | ---- | ------ | ------ |
| 1 | Create & initialize the `todos` state | `src/components/todo-app.tsx` | `Task 1` | ✅ |
| 2 | `handleDeleteTodo` function | `src/components/todo-app.tsx` | `Task 2` | ✅ |
| 3 | Render `<TodoList>` + receive its props | `src/components/todo-app.tsx` & `src/components/todo-list.tsx` | `Task 3` | ✅ |
| 4 | Wire the delete function to the button's event handler | `src/components/todo-list.tsx` | `Task 4` | ✅ |
| 5 | `handleAddTodo` function | `src/components/todo-app.tsx` | `Task 5` | ✅ |
| 6 | Render `<AddTodo>` + state & click handler | `src/components/todo-app.tsx` & `src/components/add-todo.tsx` | `Task 6` | ✅ |
| 7 | `handleChange` for the input field | `src/components/add-todo.tsx` | `Task 7` | ✅ |
| * | Bonus: Bug fixing input field | `src/components/add-todo.tsx` | `Bug fixing` | ✅ |

The bug fix makes the `Input` a controlled component by adding
`value={addTask}`; without it, the field ignored `handleChange`'s state
updates and never reflected what the user typed.

> Component map (parent → children): `TodoApp` (App) renders `AddTodo` and
> `TodoList` (Todo). `Header` and `Footer` are already complete.

## Testing

Two layers of tests cover the app:

- **Unit tests** (Vitest + React Testing Library) render each component in
  isolation and assert on behavior: `AddTodo` keeps its input controlled and
  clears it after adding, `TodoList` renders tasks and calls the delete
  handler with the right id, `TodoApp` wires everything together end-to-end
  at the component level.
- **End-to-end tests** (Playwright) drive the real app in a browser against
  the dev server: rendering the initial list, typing into the input, adding
  a to-do, deleting a to-do, and checking the console stays free of errors.

```bash
npm test          # unit tests (Vitest), single run
npm run test:watch # unit tests in watch mode
npm run test:e2e   # end-to-end tests (Playwright); starts the dev server automatically
```
