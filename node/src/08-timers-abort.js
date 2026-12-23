// API: setTimeout / setInterval from node:timers/promises · AbortController · AbortSignal.timeout · Promise.withResolvers
import { setTimeout as sleep, setInterval as every } from "node:timers/promises";

// Waits `ms`, then returns `value`.
export function later(ms, value) {
  throw new Error("TODO");
}

// Waits `ms`. Returns "done", or "canceled" if the signal aborts before.
export async function cancelableWait(ms, signal) {
  throw new Error("TODO");
}

// Calls task(signal) with a signal that aborts after `ms`.
export function withDeadline(task, ms) {
  throw new Error("TODO");
}

// Starts task(signal) and returns { result, cancel }:
// result is the promise of task, cancel() aborts the signal.
export function cancelable(task) {
  throw new Error("TODO");
}

// Calls fn every `ms`, `times` times, with for await.
export async function repeat(fn, ms, times) {
  throw new Error("TODO");
}

// { promise, open }: the promise resolves when you call open().
export function gate() {
  throw new Error("TODO");
}
