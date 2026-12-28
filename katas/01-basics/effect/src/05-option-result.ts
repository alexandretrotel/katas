// API (effect): Option.fromNullishOr · Option.map · Option.getOrElse · Option.match · Result.succeed · Result.fail · Result.match · Effect.result · Effect.fromOption
import { Effect, Option, Result } from "effect";

// The first item, or none when the list is empty.
export function first<A extends {}>(items: readonly A[]): Option.Option<A> {
  throw new Error("TODO");
}

// The port, or 3000 when there is none.
export function portOrDefault(port: Option.Option<number>): number {
  throw new Error("TODO");
}

// The same option, with the name in upper case.
export function upper(name: Option.Option<string>): Option.Option<string> {
  throw new Error("TODO");
}

// "some 2" or "none".
export function show(option: Option.Option<number>): string {
  throw new Error("TODO");
}

// An age is a whole number from 0 to 150. Anything else fails with "invalid age".
export function parseAge(text: string): Result.Result<number, string> {
  throw new Error("TODO");
}

// "age 3" or "error: invalid age".
export function ageLabel(result: Result.Result<number, string>): string {
  throw new Error("TODO");
}

// An effect that never fails: the error moves into a Result.
export function toResult<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<Result.Result<A, E>> {
  throw new Error("TODO");
}

// The value of the option. With none, it fails with "missing".
export function required<A>(option: Option.Option<A>): Effect.Effect<A, string> {
  throw new Error("TODO");
}
