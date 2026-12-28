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
  throw new Error("TODO");
}

// Same, but a bad input gives none.
export function parseUserOption(input: unknown): Option.Option<User> {
  throw new Error("TODO");
}

// Same, as an effect. A bad input fails with "invalid user".
export function loadUser(input: unknown): Effect.Effect<User, string> {
  throw new Error("TODO");
}

// true only for "admin" and "member".
export function isRole(input: unknown): input is Role {
  throw new Error("TODO");
}

// A list of strings. Anything else throws.
export function parseTags(input: unknown): readonly string[] {
  throw new Error("TODO");
}

// A whole number from 1 to 65535. Anything else throws.
export function parsePort(input: unknown): number {
  throw new Error("TODO");
}

// The input is a string like "42", and the result is the number 42. "abc" throws.
export function parseCount(input: unknown): number {
  throw new Error("TODO");
}

// The opposite: the number 42 becomes the string "42".
export function countToString(count: number): string {
  throw new Error("TODO");
}
