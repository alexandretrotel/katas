// API (effect): Option.fromNullishOr · Option.map · Option.getOrElse · Option.match · Result.succeed · Result.fail · Result.match · Effect.result · Effect.fromOption
import { Effect, Option, Result } from "effect";

// The first item, or none when the list is empty.
export function first<A extends {}>(items: readonly A[]): Option.Option<A> {
  return Option.fromNullishOr(items[0]);
}

// The port, or 3000 when there is none.
export function portOrDefault(port: Option.Option<number>): number {
  return Option.getOrElse(port, () => 3000);
}

// The same option, with the name in upper case.
export function upper(name: Option.Option<string>): Option.Option<string> {
  return Option.map(name, (text) => text.toUpperCase());
}

// "some 2" or "none".
export function show(option: Option.Option<number>): string {
  return Option.match(option, {
    onNone: () => "none",
    onSome: (value) => `some ${value}`,
  });
}

// An age is a whole number from 0 to 150. Anything else fails with "invalid age".
export function parseAge(text: string): Result.Result<number, string> {
  const age = Number(text);
  return text.trim() !== "" && Number.isInteger(age) && age >= 0 && age <= 150
    ? Result.succeed(age)
    : Result.fail("invalid age");
}

// "age 3" or "error: invalid age".
export function ageLabel(result: Result.Result<number, string>): string {
  return Result.match(result, {
    onSuccess: (age) => `age ${age}`,
    onFailure: (error) => `error: ${error}`,
  });
}

// An effect that never fails: the error moves into a Result.
export function toResult<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<Result.Result<A, E>> {
  return Effect.result(effect);
}

// The value of the option. With none, it fails with "missing".
export function required<A>(option: Option.Option<A>): Effect.Effect<A, string> {
  return Effect.fromOption(option).pipe(Effect.mapError(() => "missing"));
}
