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
  return Effect.gen(function* () {
    const dice = yield* Dice;
    return (yield* dice.roll) + (yield* dice.roll);
  });
}

// Rolls the dice one time, and adds the note "rolled 4".
export function rollAndNote(): Effect.Effect<void, never, Dice | Notes> {
  return Effect.gen(function* () {
    const dice = yield* Dice;
    const notes = yield* Notes;
    yield* notes.add(`rolled ${yield* dice.roll}`);
  });
}

// A dice that always gives the same value.
export function fixedDice(value: number): Dice["Service"] {
  return Dice.of({ roll: Effect.succeed(value) });
}

// A dice that gives 1, then 2, then 3...
export function countingDice(): Dice["Service"] {
  let count = 0;
  return Dice.of({ roll: Effect.sync(() => ++count) });
}

// Gives a dice to the effect: it always rolls `value`.
export function withDice<A, E>(
  effect: Effect.Effect<A, E, Dice>,
  value: number,
): Effect.Effect<A, E> {
  return effect.pipe(Effect.provideService(Dice, fixedDice(value)));
}

// Runs `rollAndNote` with a dice that always rolls 6, and notes that go into `list`.
export function play(list: string[]): Effect.Effect<void> {
  return rollAndNote().pipe(
    Effect.provideService(Dice, fixedDice(6)),
    Effect.provideService(
      Notes,
      Notes.of({ add: (note) => Effect.sync(() => void list.push(note)) }),
    ),
  );
}
