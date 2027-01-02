import assert from "node:assert/strict";
import { test } from "node:test";

import { act, renderHook } from "@testing-library/react";

import * as k from "#kata/08-undo-redo.tsx";

const history = Object.freeze({
  past: Object.freeze([1, 2]),
  present: 3,
  future: Object.freeze([4, 5]),
});

test("historyReducer: set", () => {
  assert.deepEqual(k.historyReducer(history, { type: "set", value: 9 }), {
    past: [1, 2, 3],
    present: 9,
    future: [],
  });
  assert.equal(k.historyReducer(history, { type: "set", value: 3 }), history);
});
test("historyReducer: undo and redo", () => {
  assert.deepEqual(k.historyReducer(history, { type: "undo" }), {
    past: [1],
    present: 2,
    future: [3, 4, 5],
  });
  assert.deepEqual(k.historyReducer(history, { type: "redo" }), {
    past: [1, 2, 3],
    present: 4,
    future: [5],
  });
  const empty = { past: [], present: 0, future: [] };
  assert.equal(k.historyReducer(empty, { type: "undo" }), empty);
  assert.equal(k.historyReducer(empty, { type: "redo" }), empty);
});
test("useHistory", () => {
  const { result } = renderHook(() => k.useHistory("a"));
  assert.partialDeepStrictEqual(result.current, { value: "a", canUndo: false, canRedo: false });
  act(() => result.current.set("b"));
  act(() => result.current.set("c"));
  act(() => result.current.undo());
  assert.partialDeepStrictEqual(result.current, { value: "b", canUndo: true, canRedo: true });
  act(() => result.current.redo());
  assert.partialDeepStrictEqual(result.current, { value: "c", canUndo: true, canRedo: false });
});
