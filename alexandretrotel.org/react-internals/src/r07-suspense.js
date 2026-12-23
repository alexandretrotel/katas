// Article: The render phase (Suspense during render)
// Simple version: here `use` throws the promise itself.
// (React throws a SuspenseException and keeps the promise somewhere else.)

const results = new WeakMap(); // promise → { status, value }

// Reads a promise during render:
//  - first time: save { status: "pending" } in `results`, then use
//    promise.then(...) to change it to "fulfilled" (value) or "rejected" (value = the error)
//  - "fulfilled" → return the value; "rejected" → throw the error; if not → throw the promise
export function use(promise) {
  throw new Error("TODO");
}

// Calls Component(). If it throws a promise: show(fallback), wait, try again.
// A real error is thrown again. At the end, show(result).
export async function renderWithSuspense(Component, fallback, show) {
  throw new Error("TODO");
}
