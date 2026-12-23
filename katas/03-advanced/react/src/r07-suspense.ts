// Article: The render phase (Suspense during render)
// Simple version: here `use` throws the promise itself.
// (React throws a SuspenseException and keeps the promise somewhere else.)

type Result = { status: "pending" | "fulfilled" | "rejected"; value?: unknown };
const results = new WeakMap<Promise<unknown>, Result>();

// Reads a promise during render:
//  - first time: save { status: "pending" } in `results`, then use
//    promise.then(...) to change it to "fulfilled" (value) or "rejected" (value = the error)
//  - "fulfilled" → return the value; "rejected" → throw the error; if not → throw the promise
export function use<T>(promise: Promise<T>): T {
  throw new Error("TODO");
}

// Calls Component(). If it throws a promise: show(fallback), wait, try again.
// A real error is thrown again. At the end, show(result).
export async function renderWithSuspense<T>(
  Component: () => T,
  fallback: T,
  show: (output: T) => void,
): Promise<void> {
  throw new Error("TODO");
}
