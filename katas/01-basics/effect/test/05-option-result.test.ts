import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect, Option, Result } from "effect";

import * as k from "#kata/05-option-result.ts";

const run = Effect.runPromise;

test("first", () => {
  assert.deepEqual(k.first(["a", "b"]), Option.some("a"));
  assert.deepEqual(k.first([0, 1]), Option.some(0));
  assert.ok(Option.isNone(k.first([])));
});
test("portOrDefault", () => {
  assert.equal(k.portOrDefault(Option.some(8080)), 8080);
  assert.equal(k.portOrDefault(Option.none()), 3000);
});
test("upper", () => {
  assert.deepEqual(k.upper(Option.some("ada")), Option.some("ADA"));
  assert.ok(Option.isNone(k.upper(Option.none())));
});
test("show", () => {
  assert.equal(k.show(Option.some(2)), "some 2");
  assert.equal(k.show(Option.none()), "none");
});
test("parseAge", () => {
  assert.deepEqual(k.parseAge("42"), Result.succeed(42));
  assert.deepEqual(k.parseAge("0"), Result.succeed(0));
  for (const text of ["", "abc", "4.5", "-1", "151"]) {
    assert.deepEqual(k.parseAge(text), Result.fail("invalid age"), text);
  }
});
test("ageLabel", () => {
  assert.equal(k.ageLabel(Result.succeed(3)), "age 3");
  assert.equal(k.ageLabel(Result.fail("invalid age")), "error: invalid age");
});
test("toResult", async () => {
  assert.deepEqual(await run(k.toResult(Effect.succeed(1))), Result.succeed(1));
  assert.deepEqual(await run(k.toResult(Effect.fail("no"))), Result.fail("no"));
});
test("required", async () => {
  assert.equal(await run(k.required(Option.some("a"))), "a");
  assert.equal(await run(Effect.flip(k.required(Option.none()))), "missing");
});
