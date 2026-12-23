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
  const { past, present, future } = history;
  switch (action.type) {
    case "set":
      if (Object.is(action.value, present)) return history;
      return { past: [...past, present], present: action.value, future: [] };
    case "undo":
      if (past.length === 0) return history;
      return { past: past.slice(0, -1), present: past.at(-1) as T, future: [present, ...future] };
    case "redo":
      if (future.length === 0) return history;
      return { past: [...past, present], present: future[0] as T, future: future.slice(1) };
    default:
      throw new Error(`Unknown action: ${JSON.stringify(action)}`);
  }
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
  const [history, dispatch] = useReducer(historyReducer<T>, {
    past: [],
    present: initial,
    future: [],
  });
  return {
    value: history.present,
    set: (value) => dispatch({ type: "set", value }),
    undo: () => dispatch({ type: "undo" }),
    redo: () => dispatch({ type: "redo" }),
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  };
}
