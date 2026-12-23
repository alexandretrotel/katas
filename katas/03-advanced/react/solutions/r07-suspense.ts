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
  const result: Result = results.get(promise) ?? { status: "pending" };
  if (!results.has(promise)) {
    results.set(promise, result);
    promise.then(
      (value) => Object.assign(result, { status: "fulfilled", value }),
      (value) => Object.assign(result, { status: "rejected", value }),
    );
  }
  if (result.status === "fulfilled") return result.value as T;
  if (result.status === "rejected") throw result.value;
  throw promise;
}

// Calls Component(). If it throws a promise: show(fallback), wait, try again.
// A real error is thrown again. At the end, show(result).
export async function renderWithSuspense<T>(
  Component: () => T,
  fallback: T,
  show: (output: T) => void,
): Promise<void> {
  while (true) {
    try {
      return show(Component());
    } catch (thrown) {
      if (!(thrown instanceof Promise)) throw thrown;
      show(fallback);
      await thrown.catch(() => {});
    }
  }
}
