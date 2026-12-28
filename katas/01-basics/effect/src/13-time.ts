// API (effect): Duration.fromInputUnsafe · Duration.toMillis · Duration.sum · Effect.sleep · Effect.delay · Effect.timeout · Effect.timeoutOption · Effect.timed
import { Duration, Effect, Option } from "effect";

// "2 seconds" → 2000; "1 minute" → 60000.
export function toMillis(input: Duration.Input): number {
  throw new Error("TODO");
}

// The sum of the two durations.
export function addDurations(a: Duration.Duration, b: Duration.Duration): Duration.Duration {
  throw new Error("TODO");
}

// Waits `millis` milliseconds, then succeeds with the value.
export function later<A>(value: A, millis: number): Effect.Effect<A> {
  throw new Error("TODO");
}

// The same effect, but it starts after `millis` milliseconds.
export function delayed<A, E>(effect: Effect.Effect<A, E>, millis: number): Effect.Effect<A, E> {
  throw new Error("TODO");
}

// When the effect takes more than `millis` milliseconds, it fails with "too slow".
export function withLimit<A>(effect: Effect.Effect<A>, millis: number): Effect.Effect<A, string> {
  throw new Error("TODO");
}

// The value, or none when the effect takes more than `millis` milliseconds.
export function maybe<A, E>(
  effect: Effect.Effect<A, E>,
  millis: number,
): Effect.Effect<Option.Option<A>, E> {
  throw new Error("TODO");
}

// Runs the effect, and returns how many milliseconds it took.
export function measure<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<number, E> {
  throw new Error("TODO");
}
