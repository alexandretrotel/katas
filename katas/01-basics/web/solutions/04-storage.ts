// API: localStorage (getItem, setItem, removeItem) · Object.keys · JSON · the "storage" event
// The storage only keeps strings, and they stay after the page closes.

// Saves any value as JSON.
export function save(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// Reads it back. Returns `fallback` if the key is missing, or if the JSON is broken.
export function load<T>(key: string, fallback: T): T {
  const text = localStorage.getItem(key);
  if (text === null) return fallback;
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

// Removes all the keys that start with `prefix`, and only them.
export function clearPrefix(prefix: string): void {
  for (const key of Object.keys(localStorage))
    if (key.startsWith(prefix)) localStorage.removeItem(key);
}

// Calls fn(newValue) when ANOTHER tab changes this key. The value is null if the tab removes it.
// Returns a function that stops listening. (window receives the "storage" event.)
export function onOtherTab(key: string, fn: (value: string | null) => void): () => void {
  const listener = (event: StorageEvent) => {
    if (event.key === key) fn(event.newValue);
  };
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}
