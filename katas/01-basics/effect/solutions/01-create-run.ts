// API (effect): Effect.succeed · Effect.fail · Effect.sync · Effect.try · Effect.promise · Effect.tryPromise · Effect.runSync · Effect.runPromise
import { Effect } from "effect";

// An effect that succeeds with n + 1.
export function increment(n: number): Effect.Effect<number> {
  return Effect.succeed(n + 1);
}

// An effect that fails with the string "empty".
export function failEmpty(): Effect.Effect<never, string> {
  return Effect.fail("empty");
}

// An effect that calls f each time it runs, and not when it is created.
export function lazy<A>(f: () => A): Effect.Effect<A> {
  return Effect.sync(f);
}

// Parses JSON. A bad text fails with the string "invalid json".
export function parseJson(text: string): Effect.Effect<unknown, string> {
  return Effect.try({
    try: () => JSON.parse(text) as unknown,
    catch: () => "invalid json",
  });
}

// Wraps a promise that never rejects.
export function fromPromise<A>(load: () => Promise<A>): Effect.Effect<A> {
  return Effect.promise(load);
}

// Wraps a promise that can reject. The failure is the message of the error.
export function fromRiskyPromise<A>(load: () => Promise<A>): Effect.Effect<A, string> {
  return Effect.tryPromise({
    try: load,
    catch: (error) => (error instanceof Error ? error.message : String(error)),
  });
}

// Runs an effect that is not async, and returns its value.
export function run<A>(effect: Effect.Effect<A>): A {
  return Effect.runSync(effect);
}

// Runs an effect, and returns a promise of its value.
export function runAsync<A, E>(effect: Effect.Effect<A, E>): Promise<A> {
  return Effect.runPromise(effect);
}
