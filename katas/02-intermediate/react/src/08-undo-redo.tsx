// API: useReducer · at(-1) · slice · spread
// The next value to redo is future[0].
import { useReducer } from "react";

export type History<T> = { past: readonly T[]; present: T; future: readonly T[] };
export type Action<T> = { type: "set"; value: T } | { type: "undo" } | { type: "redo" };

// Pure function, returns a new history:
//   { type: "set", value } → present goes to the end of past, future becomes empty.
//                            Same value (Object.is) → returns the SAME history object
//   { type: "undo" }       → present goes to the start of future, the last of past becomes present
//   { type: "redo" }       → the opposite
//   nothing to undo or redo → returns the same history object
export function historyReducer<T>(history: History<T>, action: Action<T>): History<T> {
  throw new Error("TODO");
}

type HistoryState<T> = {
  value: T;
  set: (value: T) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
};

// Returns { value, set(value), undo(), redo(), canUndo, canRedo }.
export function useHistory<T>(initial: T): HistoryState<T> {
  throw new Error("TODO");
}
