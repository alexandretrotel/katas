// API (effect): Context.Service · yield* Service · Effect.provideService · Service.of
import { Context, Effect } from "effect";

export class Dice extends Context.Service<
  Dice,
  {
    readonly roll: Effect.Effect<number>;
  }
>()("katas/Dice") {}

export class Notes extends Context.Service<
  Notes,
  {
    readonly add: (note: string) => Effect.Effect<void>;
  }
>()("katas/Notes") {}

// Rolls the dice two times, and returns the sum.
export function rollTwice(): Effect.Effect<number, never, Dice> {
  throw new Error("TODO");
}

// Rolls the dice one time, and adds the note "rolled 4".
export function rollAndNote(): Effect.Effect<void, never, Dice | Notes> {
  throw new Error("TODO");
}

// A dice that always gives the same value.
export function fixedDice(value: number): Dice["Service"] {
  throw new Error("TODO");
}

// A dice that gives 1, then 2, then 3...
export function countingDice(): Dice["Service"] {
  throw new Error("TODO");
}

// Gives a dice to the effect: it always rolls `value`.
export function withDice<A, E>(
  effect: Effect.Effect<A, E, Dice>,
  value: number,
): Effect.Effect<A, E> {
  throw new Error("TODO");
}

// Runs `rollAndNote` with a dice that always rolls 6, and notes that go into `list`.
export function play(list: string[]): Effect.Effect<void> {
  throw new Error("TODO");
}
