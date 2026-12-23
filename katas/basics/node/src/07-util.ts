// API (node:util): promisify · inspect · format · isDeepStrictEqual · stripVTControlCharacters
import util from "node:util";

// Turns a function with a callback (err, value) into a function that returns a promise.
export function toPromise<A, T>(
  fn: (arg: A, callback: (err: Error | null, value?: T) => void) => void,
): (arg: A) => Promise<T> {
  throw new Error("TODO");
}

// Compares two values deeply: ({ a: [1] }, { a: [1] }) → true
export function same(a: unknown, b: unknown): boolean {
  throw new Error("TODO");
}

// Prints a whole object, without "[Object]", even when it is very deep.
export function show(value: unknown): string {
  throw new Error("TODO");
}

// ("%s is %d years old", "Ann", 30) → "Ann is 30 years old"
export function message(template: string, ...values: unknown[]): string {
  throw new Error("TODO");
}

// "\x1b[31merror\x1b[0m" → "error"
export function withoutColors(text: string): string {
  throw new Error("TODO");
}
