// Learn: a custom hook is a function that starts with "use" and calls other hooks
import { useEffect, useState } from "react";

// const [on, toggle] = useToggle(false); toggle() changes on ↔ off.
export function useToggle(initial) {
  throw new Error("TODO");
}

// Like useState, but the value is saved in localStorage under `key` (use JSON).
// First render: read the saved value, or use `initial`.
// Give a FUNCTION to useState, so you read localStorage only once.
export function useLocalStorage(key, initial) {
  throw new Error("TODO");
}

// Returns `value`, but only after it has not changed for `ms`.
// Useful to avoid one request per key press.
export function useDebounce(value, ms) {
  throw new Error("TODO");
}
