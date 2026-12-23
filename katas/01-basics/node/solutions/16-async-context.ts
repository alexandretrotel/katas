// API (node:async_hooks): AsyncLocalStorage (run, getStore)
// The goal: find the request ID anywhere, without passing it as a parameter.
import { AsyncLocalStorage } from "node:async_hooks";

const storage = new AsyncLocalStorage<string>();

// Runs fn in a context where the current ID is `id`, and returns its result.
export function withRequestId<T>(id: string, fn: () => T): T {
  return storage.run(id, fn);
}

// The ID of the current context, or undefined outside of one.
export function currentRequestId(): string | undefined {
  return storage.getStore();
}

// "hello" → "[req-1] hello", or "[-] hello" outside of a request.
export function logLine(message: string): string {
  return `[${storage.getStore() ?? "-"}] ${message}`;
}
