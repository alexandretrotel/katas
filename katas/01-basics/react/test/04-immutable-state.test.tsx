import assert from "node:assert/strict";
import { test } from "node:test";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/04-immutable-state.tsx";

const a = Object.freeze({ id: 1, text: "a", done: false });
const b = Object.freeze({ id: 2, text: "b", done: false });
const todos = Object.freeze([a, b]);

test("addTodo", () => {
  const c = { id: 3, text: "c", done: false };
  assert.deepEqual(k.addTodo(todos, c), [a, b, c]);
});
test("toggleTodo", () => {
  const result = k.toggleTodo(todos, 2);
  assert.deepEqual(result, [a, { ...b, done: true }]);
  assert.equal(result[0], a);
});
test("removeTodo", () => assert.deepEqual(k.removeTodo(todos, 1), [b]));
test("moveTo", () => {
  const user = Object.freeze({
    name: "Ann",
    address: Object.freeze({ city: "Lyon", country: "FR" }),
  });
  assert.deepEqual(k.moveTo(user, "Paris"), {
    name: "Ann",
    address: { city: "Paris", country: "FR" },
  });
});
test("Tags", async () => {
  render(<k.Tags initialTags={["js", "rust", "sql"]} />);
  await userEvent.click(screen.getByRole("button", { name: "rust" }));
  assert.deepEqual(
    screen.getAllByRole("button").map((b) => b.textContent),
    ["js", "sql"],
  );
});
