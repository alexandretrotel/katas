import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/r03-use-memo.ts";

test("sameDeps", () => {
  assert.equal(k.sameDeps([1, NaN], [1, NaN]), true);
  assert.equal(k.sameDeps([{}], [{}]), false);
  assert.equal(k.sameDeps([1], [1, 2]), false);
});
test("useRef", () => {
  const react = new k.MiniReact();
  const ref = react.render((R) => R.useRef(0));
  ref.current = 5;
  assert.equal(
    react.render((R) => R.useRef(0)),
    ref,
  );
  assert.equal(ref.current, 5);
});
test("useMemo", () => {
  const react = new k.MiniReact();
  let runs = 0;
  const C = (dep: string) => (R: k.MiniReact) => R.useMemo(() => ({ run: ++runs }), [dep]);
  const first = react.render(C("a"));
  assert.equal(react.render(C("a")), first);
  assert.notEqual(react.render(C("b")), first);
  assert.equal(runs, 2);
});
test("useCallback", () => {
  const react = new k.MiniReact();
  const C = (dep: string) => (R: k.MiniReact) => R.useCallback(() => dep, [dep]);
  const first = react.render(C("a"));
  assert.equal(react.render(C("a")), first);
  assert.equal(react.render(C("b"))(), "b");
});
