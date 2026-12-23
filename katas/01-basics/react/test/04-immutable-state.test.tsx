import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import * as k from "#kata/04-immutable-state.tsx";

const a = Object.freeze({ id: 1, text: "a", done: false });
const b = Object.freeze({ id: 2, text: "b", done: false });
const todos = Object.freeze([a, b]);

test("addTodo", () => {
  const c = { id: 3, text: "c", done: false };
  expect(k.addTodo(todos, c)).toEqual([a, b, c]);
});
test("toggleTodo", () => {
  const result = k.toggleTodo(todos, 2);
  expect(result).toEqual([a, { ...b, done: true }]);
  expect(result[0]).toBe(a);
});
test("removeTodo", () => expect(k.removeTodo(todos, 1)).toEqual([b]));
test("moveTo", () => {
  const user = Object.freeze({
    name: "Ann",
    address: Object.freeze({ city: "Lyon", country: "FR" }),
  });
  expect(k.moveTo(user, "Paris")).toEqual({
    name: "Ann",
    address: { city: "Paris", country: "FR" },
  });
});
test("Tags", async () => {
  render(<k.Tags initialTags={["js", "rust", "sql"]} />);
  await userEvent.click(screen.getByRole("button", { name: "rust" }));
  expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["js", "sql"]);
});
