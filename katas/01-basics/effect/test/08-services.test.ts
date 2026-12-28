import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect } from "effect";

import * as k from "#kata/08-services.ts";

const run = Effect.runPromise;
const sequence = (...values: number[]) =>
  k.Dice.of({ roll: Effect.sync(() => values.shift() ?? 0) });

test("rollTwice", async () => {
  const effect = k.rollTwice().pipe(Effect.provideService(k.Dice, sequence(2, 5)));
  assert.equal(await run(effect), 7);
});
test("rollAndNote", async () => {
  const list: string[] = [];
  const notes = k.Notes.of({ add: (note) => Effect.sync(() => void list.push(note)) });
  const effect = k
    .rollAndNote()
    .pipe(Effect.provideService(k.Dice, sequence(4)), Effect.provideService(k.Notes, notes));
  await run(effect);
  assert.deepEqual(list, ["rolled 4"]);
});
test("fixedDice", async () => {
  const dice = k.fixedDice(3);
  assert.equal(await run(dice.roll), 3);
  assert.equal(await run(dice.roll), 3);
});
test("countingDice", async () => {
  const dice = k.countingDice();
  assert.deepEqual(await run(Effect.all([dice.roll, dice.roll, dice.roll])), [1, 2, 3]);
  assert.equal(await run(k.countingDice().roll), 1);
});
test("withDice", async () => {
  const twice = Effect.gen(function* () {
    const dice = yield* k.Dice;
    return [yield* dice.roll, yield* dice.roll];
  });
  assert.deepEqual(await run(k.withDice(twice, 5)), [5, 5]);
});
test("play", async () => {
  const list: string[] = [];
  const effect = k.play(list);
  assert.deepEqual(list, []);
  await run(effect);
  assert.deepEqual(list, ["rolled 6"]);
});
