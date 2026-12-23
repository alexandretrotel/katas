// API (node:async_hooks): AsyncLocalStorage (run, getStore)
// The goal: find the request ID anywhere, without passing it as a parameter.
import { AsyncLocalStorage } from "node:async_hooks";

const storage = new AsyncLocalStorage();

// Runs fn in a context where the current ID is `id`, and returns its result.
export function withRequestId(id, fn) {
  throw new Error("TODO");
}

// The ID of the current context, or undefined outside of one.
export function currentRequestId() {
  throw new Error("TODO");
}

// "hello" → "[req-1] hello", or "[-] hello" outside of a request.
export function logLine(message) {
  throw new Error("TODO");
}
