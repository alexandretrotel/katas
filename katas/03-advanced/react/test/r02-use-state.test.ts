import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/r02-use-state.ts";

const Counter = (React: k.MiniReact) => {
  const [count, setCount] = React.useState(0);
  const [name, setName] = React.useState("Ann");
  return { count, setCount, name, setName };
};
test("basicStateReducer", () => {
  assert.equal(k.basicStateReducer(1, 5), 5);
  assert.equal(
    k.basicStateReducer(1, (n) => n + 1),
    2,
  );
});
test("each hook has its own slot", () => {
  const react = new k.MiniReact();
  const first = react.render(Counter);
  assert.deepEqual([first.count, first.name], [0, "Ann"]);
  first.setName("Bob");
  const second = react.render(Counter);
  assert.deepEqual([second.count, second.name], [0, "Bob"]);
});
test("3 × setCount(count + 1) → 1, 3 × setCount(c => c + 1) → +3", () => {
  const react = new k.MiniReact();
  const { count, setCount } = react.render(Counter);
  for (let i = 0; i < 3; i++) setCount(count + 1);
  const next = react.render(Counter);
  assert.equal(next.count, 1);
  for (let i = 0; i < 3; i++) next.setCount((c) => c + 1);
  assert.equal(react.render(Counter).count, 4);
  assert.equal(react.render(Counter).count, 4);
});
