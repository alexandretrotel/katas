// API (effect): pipe · Effect.map · Effect.flatMap · Effect.andThen · Effect.tap · Effect.as · Effect.zip · Effect.zipWith
import { Effect } from "effect";

// Two effects to use below.
export const parse = (text: string): Effect.Effect<number, string> =>
  Number.isNaN(Number(text)) ? Effect.fail(`not a number: ${text}`) : Effect.succeed(Number(text));

export const half = (n: number): Effect.Effect<number, string> =>
  n % 2 === 0 ? Effect.succeed(n / 2) : Effect.fail(`odd: ${n}`);

// The same effect, with its value multiplied by 2.
export function double<E>(effect: Effect.Effect<number, E>): Effect.Effect<number, E> {
  return effect.pipe(Effect.map((n) => n * 2));
}

// Parses the text, then takes the half of the number. Use `parse` and `half`.
export function parseHalf(text: string): Effect.Effect<number, string> {
  return parse(text).pipe(Effect.flatMap(half));
}

// Parses the text, takes the half two times, and returns "result: 3".
export function quarterLabel(text: string): Effect.Effect<string, string> {
  return parse(text).pipe(
    Effect.andThen(half),
    Effect.andThen(half),
    Effect.map((n) => `result: ${n}`),
  );
}

// Adds the value to `seen`, and keeps the value of the effect.
export function record<A, E>(effect: Effect.Effect<A, E>, seen: A[]): Effect.Effect<A, E> {
  return effect.pipe(Effect.tap((value) => Effect.sync(() => seen.push(value))));
}

// Runs the effect, but its value becomes "done".
export function done<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<string, E> {
  return effect.pipe(Effect.as("done"));
}

// Runs a, then b, and returns both values.
export function pair<A, B, E>(
  a: Effect.Effect<A, E>,
  b: Effect.Effect<B, E>,
): Effect.Effect<[A, B], E> {
  return Effect.zip(a, b);
}

// Runs a, then b, and returns the sum.
export function add<E>(
  a: Effect.Effect<number, E>,
  b: Effect.Effect<number, E>,
): Effect.Effect<number, E> {
  return Effect.zipWith(a, b, (x, y) => x + y);
}
