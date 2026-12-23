// API: setTimeout / setInterval from node:timers/promises · AbortController · AbortSignal.timeout · Promise.withResolvers
import { setTimeout as sleep, setInterval as every } from "node:timers/promises";

// Waits `ms`, then returns `value`.
export function later<T>(ms: number, value: T): Promise<T> {
  return sleep(ms, value);
}

// Waits `ms`. Returns "done", or "canceled" if the signal aborts before.
export async function cancelableWait(
  ms: number,
  signal: AbortSignal,
): Promise<"done" | "canceled"> {
  try {
    await sleep(ms, undefined, { signal });
    return "done";
  } catch {
    return "canceled";
  }
}

// Calls task(signal) with a signal that aborts after `ms`.
export function withDeadline<T>(task: (signal: AbortSignal) => Promise<T>, ms: number): Promise<T> {
  return task(AbortSignal.timeout(ms));
}

// Starts task(signal) and returns { result, cancel }:
// result is the promise of task, cancel() aborts the signal.
export function cancelable<T>(task: (signal: AbortSignal) => Promise<T>): {
  result: Promise<T>;
  cancel: () => void;
} {
  const controller = new AbortController();
  return { result: task(controller.signal), cancel: () => controller.abort() };
}

// Calls fn every `ms`, `times` times, with for await.
export async function repeat(fn: () => void, ms: number, times: number): Promise<void> {
  let count = 0;
  for await (const _ of every(ms)) {
    fn();
    if (++count === times) break;
  }
}

// { promise, open }: the promise resolves when you call open().
export function gate(): { promise: Promise<void>; open: () => void } {
  const { promise, resolve } = Promise.withResolvers<void>();
  return { promise, open: () => resolve() };
}
