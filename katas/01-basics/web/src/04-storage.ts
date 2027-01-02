// API: localStorage (getItem, setItem, removeItem) · Object.keys · JSON · the "storage" event
// The storage only keeps strings, and they stay after the page closes.

// Saves any value as JSON.
export function save(key: string, value: unknown): void {
  throw new Error("TODO");
}

// Reads it back. Returns `fallback` if the key is missing, or if the JSON is broken.
export function load<T>(key: string, fallback: T): T {
  throw new Error("TODO");
}

// Removes all the keys that start with `prefix`, and only them.
export function clearPrefix(prefix: string): void {
  throw new Error("TODO");
}

// Calls fn(newValue) when ANOTHER tab changes this key. The value is null if the tab removes it.
// Returns a function that stops listening. (window receives the "storage" event.)
export function onOtherTab(key: string, fn: (value: string | null) => void): () => void {
  throw new Error("TODO");
}
