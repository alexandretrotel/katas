import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";

import { act, renderHook } from "@testing-library/react";

import * as k from "#kata/10-custom-hooks.tsx";

beforeEach(() => localStorage.clear());
afterEach(() => mock.timers.reset());

test("useToggle", () => {
  const { result } = renderHook(() => k.useToggle(false));
  act(() => result.current[1]());
  assert.equal(result.current[0], true);
  act(() => result.current[1]());
  assert.equal(result.current[0], false);
});
test("useLocalStorage", () => {
  const first = renderHook(() => k.useLocalStorage("theme", { dark: false }));
  assert.deepEqual(first.result.current[0], { dark: false });
  act(() => first.result.current[1]({ dark: true }));
  assert.deepEqual(JSON.parse(localStorage.getItem("theme") ?? ""), { dark: true });
  first.unmount();
  const second = renderHook(() => k.useLocalStorage("theme", { dark: false }));
  assert.deepEqual(second.result.current[0], { dark: true });
});
test("useDebounce", () => {
  mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
  const { result, rerender } = renderHook(({ text }) => k.useDebounce(text, 300), {
    initialProps: { text: "a" },
  });
  assert.equal(result.current, "a");
  rerender({ text: "ab" });
  act(() => mock.timers.tick(200));
  rerender({ text: "abc" });
  act(() => mock.timers.tick(200));
  assert.equal(result.current, "a");
  act(() => mock.timers.tick(100));
  assert.equal(result.current, "abc");
});
