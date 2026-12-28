// API (effect): Effect.succeed · Effect.fail · Effect.sync · Effect.try · Effect.promise · Effect.tryPromise · Effect.runSync · Effect.runPromise
import { Effect } from "effect";

// An effect that succeeds with n + 1.
export function increment(n: number): Effect.Effect<number> {
  throw new Error("TODO");
}

// An effect that fails with the string "empty".
export function failEmpty(): Effect.Effect<never, string> {
  throw new Error("TODO");
}

// An effect that calls f each time it runs, and not when it is created.
export function lazy<A>(f: () => A): Effect.Effect<A> {
  throw new Error("TODO");
}

// Parses JSON. A bad text fails with the string "invalid json".
export function parseJson(text: string): Effect.Effect<unknown, string> {
  throw new Error("TODO");
}

// Wraps a promise that never rejects.
export function fromPromise<A>(load: () => Promise<A>): Effect.Effect<A> {
  throw new Error("TODO");
}

// Wraps a promise that can reject. The failure is the message of the error.
export function fromRiskyPromise<A>(load: () => Promise<A>): Effect.Effect<A, string> {
  throw new Error("TODO");
}

// Runs an effect that is not async, and returns its value.
export function run<A>(effect: Effect.Effect<A>): A {
  throw new Error("TODO");
}

// Runs an effect, and returns a promise of its value.
export function runAsync<A, E>(effect: Effect.Effect<A, E>): Promise<A> {
  throw new Error("TODO");
}
