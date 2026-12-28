// API (effect): Effect.all · Effect.forEach · concurrency · mode: "result" · Effect.partition · Effect.firstSuccessOf
import { Effect, Result } from "effect";

// Runs both effects, and returns the two values in a tuple.
export function both<A, B, E>(
  a: Effect.Effect<A, E>,
  b: Effect.Effect<B, E>,
): Effect.Effect<[A, B], E> {
  return Effect.all([a, b]);
}

// Runs both effects, and returns an object with the two values.
export function profile<E>(
  name: Effect.Effect<string, E>,
  age: Effect.Effect<number, E>,
): Effect.Effect<{ name: string; age: number }, E> {
  return Effect.all({ name, age });
}

// Calls load for each id, one after the other, and returns the values in order.
export function loadAll<A, E>(
  ids: readonly number[],
  load: (id: number) => Effect.Effect<A, E>,
): Effect.Effect<A[], E> {
  return Effect.forEach(ids, load);
}

// Same, but with at most `limit` calls at the same time.
export function loadAllWithLimit<A, E>(
  ids: readonly number[],
  load: (id: number) => Effect.Effect<A, E>,
  limit: number,
): Effect.Effect<A[], E> {
  return Effect.forEach(ids, load, { concurrency: limit });
}

// Runs all the effects, even after a failure. Each one gives a Result.
export function settle<A, E>(
  effects: readonly Effect.Effect<A, E>[],
): Effect.Effect<Result.Result<A, E>[]> {
  return Effect.all(effects, { mode: "result" });
}

// Calls check for each number, and never fails. Returns the values on one side, the errors on the other.
export function split<A, E>(
  numbers: readonly number[],
  check: (n: number) => Effect.Effect<A, E>,
): Effect.Effect<[values: A[], errors: E[]]> {
  return Effect.partition(numbers, check);
}

// The value of the first effect that succeeds. It tries them in order.
export function firstOk<A, E>(effects: readonly Effect.Effect<A, E>[]): Effect.Effect<A, E> {
  return Effect.firstSuccessOf(effects);
}
