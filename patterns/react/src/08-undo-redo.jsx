// API: useReducer · at(-1) · slice · spread
// The history is { past: [...], present, future: [...] }. The next value to redo is future[0].
import { useReducer } from "react";

// Pure function, returns a new history:
//   { type: "set", value } → present goes to the end of past, future becomes empty.
//                            Same value (Object.is) → returns the SAME history object
//   { type: "undo" }       → present goes to the start of future, the last of past becomes present
//   { type: "redo" }       → the opposite
//   nothing to undo or redo → returns the same history object
export function historyReducer(history, action) {
  throw new Error("TODO");
}

// Returns { value, set(value), undo(), redo(), canUndo, canRedo }.
export function useHistory(initial) {
  throw new Error("TODO");
}
