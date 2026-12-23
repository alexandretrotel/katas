import { act, renderHook } from "@testing-library/react";
import { expect, test } from "vitest";

import * as k from "#kata/08-undo-redo.tsx";

const history = Object.freeze({
  past: Object.freeze([1, 2]),
  present: 3,
  future: Object.freeze([4, 5]),
});

test("historyReducer: set", () => {
  expect(k.historyReducer(history, { type: "set", value: 9 })).toEqual({
    past: [1, 2, 3],
    present: 9,
    future: [],
  });
  expect(k.historyReducer(history, { type: "set", value: 3 })).toBe(history);
});
test("historyReducer: undo and redo", () => {
  expect(k.historyReducer(history, { type: "undo" })).toEqual({
    past: [1],
    present: 2,
    future: [3, 4, 5],
  });
  expect(k.historyReducer(history, { type: "redo" })).toEqual({
    past: [1, 2, 3],
    present: 4,
    future: [5],
  });
  const empty = { past: [], present: 0, future: [] };
  expect(k.historyReducer(empty, { type: "undo" })).toBe(empty);
  expect(k.historyReducer(empty, { type: "redo" })).toBe(empty);
});
test("useHistory", () => {
  const { result } = renderHook(() => k.useHistory("a"));
  expect(result.current).toMatchObject({ value: "a", canUndo: false, canRedo: false });
  act(() => result.current.set("b"));
  act(() => result.current.set("c"));
  act(() => result.current.undo());
  expect(result.current).toMatchObject({ value: "b", canUndo: true, canRedo: true });
  act(() => result.current.redo());
  expect(result.current).toMatchObject({ value: "c", canUndo: true, canRedo: false });
});
