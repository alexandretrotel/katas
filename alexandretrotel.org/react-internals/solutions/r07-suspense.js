// Article: The render phase (Suspense during render)
// Simple version: here `use` throws the promise itself.
// (React throws a SuspenseException and keeps the promise somewhere else.)

const results = new WeakMap(); // promise → { status, value }

// Reads a promise during render:
//  - first time: save { status: "pending" } in `results`, then use
//    promise.then(...) to change it to "fulfilled" (value) or "rejected" (value = the error)
//  - "fulfilled" → return the value; "rejected" → throw the error; if not → throw the promise
export function use(promise) {
  let result = results.get(promise);
  if (!result) {
    result = { status: "pending" };
    results.set(promise, result);
    promise.then(
      (value) => Object.assign(result, { status: "fulfilled", value }),
      (value) => Object.assign(result, { status: "rejected", value }),
    );
  }
  if (result.status === "fulfilled") return result.value;
  if (result.status === "rejected") throw result.value;
  throw promise;
}

// Calls Component(). If it throws a promise: show(fallback), wait, try again.
// A real error is thrown again. At the end, show(result).
export async function renderWithSuspense(Component, fallback, show) {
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
