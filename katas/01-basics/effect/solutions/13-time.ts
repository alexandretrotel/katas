// API (effect): Duration.fromInputUnsafe · Duration.toMillis · Duration.sum · Effect.sleep · Effect.delay · Effect.timeout · Effect.timeoutOption · Effect.timed
import { Duration, Effect, Option } from "effect";

// "2 seconds" → 2000; "1 minute" → 60000.
export function toMillis(input: Duration.Input): number {
  return Duration.toMillis(Duration.fromInputUnsafe(input));
}

// The sum of the two durations.
export function addDurations(a: Duration.Duration, b: Duration.Duration): Duration.Duration {
  return Duration.sum(a, b);
}

// Waits `millis` milliseconds, then succeeds with the value.
export function later<A>(value: A, millis: number): Effect.Effect<A> {
  return Effect.sleep(Duration.millis(millis)).pipe(Effect.as(value));
}

// The same effect, but it starts after `millis` milliseconds.
export function delayed<A, E>(effect: Effect.Effect<A, E>, millis: number): Effect.Effect<A, E> {
  return effect.pipe(Effect.delay(Duration.millis(millis)));
}

// When the effect takes more than `millis` milliseconds, it fails with "too slow".
export function withLimit<A>(effect: Effect.Effect<A>, millis: number): Effect.Effect<A, string> {
  return effect.pipe(
    Effect.timeout(Duration.millis(millis)),
    Effect.mapError(() => "too slow"),
  );
}

// The value, or none when the effect takes more than `millis` milliseconds.
export function maybe<A, E>(
  effect: Effect.Effect<A, E>,
  millis: number,
): Effect.Effect<Option.Option<A>, E> {
  return effect.pipe(Effect.timeoutOption(Duration.millis(millis)));
}

// Runs the effect, and returns how many milliseconds it took.
export function measure<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<number, E> {
  return Effect.timed(effect).pipe(Effect.map(([duration]) => Duration.toMillis(duration)));
}
