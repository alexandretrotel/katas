// API: setTimeout from node:timers/promises (with { signal }) · signal.throwIfAborted · try / catch in a loop
import { setTimeout as sleep } from "node:timers/promises";

type Options = { max: number; delay?: number; signal?: AbortSignal };

// How long to wait after a failed attempt: 1 → delay, 2 → delay * 2, 3 → delay * 4...
export function backoff(attempt: number, delay: number): number {
  return delay * 2 ** (attempt - 1);
}

// Calls task() until it works, at most `max` times, and returns its result.
// After a failure, waits backoff(attempt, delay). If the last attempt fails, throws its error.
// If the signal aborts, stops right away, even during a wait.
export async function retry<T>(
  task: () => Promise<T>,
  { max, delay = 100, signal }: Options,
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    signal?.throwIfAborted();
    try {
      return await task();
    } catch (error) {
      if (attempt === max) throw error;
    }
    await sleep(backoff(attempt, delay), undefined, signal && { signal });
  }
}
