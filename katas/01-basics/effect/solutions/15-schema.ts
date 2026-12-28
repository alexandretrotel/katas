// API (effect): Schema.Struct · Schema.decodeUnknownSync · Schema.decodeUnknownOption · Schema.decodeUnknownEffect · Schema.is · Schema.Literals · Schema.Array · Schema.check · Schema.FiniteFromString · Schema.encodeSync
import { Effect, Option, Schema } from "effect";

export const User = Schema.Struct({
  name: Schema.String,
  age: Schema.Number,
});
export type User = typeof User.Type;

export type Role = "admin" | "member";

// Checks the input against `User`. A bad input throws.
export function parseUser(input: unknown): User {
  return Schema.decodeUnknownSync(User)(input);
}

// Same, but a bad input gives none.
export function parseUserOption(input: unknown): Option.Option<User> {
  return Schema.decodeUnknownOption(User)(input);
}

// Same, as an effect. A bad input fails with "invalid user".
export function loadUser(input: unknown): Effect.Effect<User, string> {
  return Schema.decodeUnknownEffect(User)(input).pipe(Effect.mapError(() => "invalid user"));
}

// true only for "admin" and "member".
export function isRole(input: unknown): input is Role {
  return Schema.is(Schema.Literals(["admin", "member"]))(input);
}

// A list of strings. Anything else throws.
export function parseTags(input: unknown): readonly string[] {
  return Schema.decodeUnknownSync(Schema.Array(Schema.String))(input);
}

// A whole number from 1 to 65535. Anything else throws.
export function parsePort(input: unknown): number {
  const Port = Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 65535 }));
  return Schema.decodeUnknownSync(Port)(input);
}

// The input is a string like "42", and the result is the number 42. "abc" throws.
export function parseCount(input: unknown): number {
  return Schema.decodeUnknownSync(Schema.FiniteFromString)(input);
}

// The opposite: the number 42 becomes the string "42".
export function countToString(count: number): string {
  return Schema.encodeSync(Schema.FiniteFromString)(count);
}
