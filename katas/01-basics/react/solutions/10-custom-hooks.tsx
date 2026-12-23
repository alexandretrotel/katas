// Learn: a custom hook is a function that starts with "use" and calls other hooks
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";

// const [on, toggle] = useToggle(false); toggle() changes on ↔ off.
export function useToggle(initial: boolean): [on: boolean, toggle: () => void] {
  const [on, setOn] = useState(initial);
  return [on, () => setOn((value) => !value)];
}

// Like useState, but the value is saved in localStorage under `key` (use JSON).
// First render: read the saved value, or use `initial`.
// Give a FUNCTION to useState, so you read localStorage only once.
export function useLocalStorage<T>(key: string, initial: T): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    const saved = localStorage.getItem(key);
    return saved === null ? initial : JSON.parse(saved);
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

// Returns `value`, but only after it has not changed for `ms`.
// Useful to avoid one request per key press.
export function useDebounce<T>(value: T, ms: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return debounced;
}
