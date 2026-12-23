// API (node:async_hooks): AsyncLocalStorage (run, getStore)
// The goal: find the request ID anywhere, without passing it as a parameter.
import { AsyncLocalStorage } from "node:async_hooks";

const storage = new AsyncLocalStorage<string>();

// Runs fn in a context where the current ID is `id`, and returns its result.
export function withRequestId<T>(id: string, fn: () => T): T {
  throw new Error("TODO");
}

// The ID of the current context, or undefined outside of one.
export function currentRequestId(): string | undefined {
  throw new Error("TODO");
}

// "hello" → "[req-1] hello", or "[-] hello" outside of a request.
export function logLine(message: string): string {
  throw new Error("TODO");
}
