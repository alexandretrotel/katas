// API (effect): Effect.gen · yield* · return yield* Effect.fail · Loops in a generator
import { Effect } from "effect";

const PRICES: Record<string, number> = { tea: 3, cake: 5, soup: 8 };

// An effect to use below.
export const priceOf = (item: string): Effect.Effect<number, string> => {
  const price = PRICES[item];
  return price === undefined ? Effect.fail(`unknown item: ${item}`) : Effect.succeed(price);
};

// Runs a, then b, and returns the sum. Write it with a generator.
export function add<E>(
  a: Effect.Effect<number, E>,
  b: Effect.Effect<number, E>,
): Effect.Effect<number, E> {
  throw new Error("TODO");
}

// a / b. When b is 0, it fails with "division by zero".
export function divide(a: number, b: number): Effect.Effect<number, string> {
  throw new Error("TODO");
}

// The total price of the items. Use `priceOf`. It stops at the first unknown item.
export function total(items: readonly string[]): Effect.Effect<number, string> {
  throw new Error("TODO");
}

// The price of the item, or 0 when the price is more than the budget.
// An unknown item still fails.
export function affordable(item: string, budget: number): Effect.Effect<number, string> {
  throw new Error("TODO");
}

// Runs the effects in order, and returns the first value above the limit.
// It must not run the effects that come after. With no such value, it fails with "none".
export function firstAbove(
  effects: readonly Effect.Effect<number>[],
  limit: number,
): Effect.Effect<number, string> {
  throw new Error("TODO");
}
