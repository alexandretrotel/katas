import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect } from "effect";

import * as k from "#kata/09-layers.ts";

const run = Effect.runPromise;
const query = Effect.gen(function* () {
  const database = yield* k.Database;
  return yield* database.query("select 1");
});
const url = Effect.gen(function* () {
  return (yield* k.Settings).url;
});

test("settingsLayer", async () => {
  assert.equal(await run(url.pipe(Effect.provide(k.settingsLayer("db://a")))), "db://a");
});
test("databaseLayer", async () => {
  const effect = query.pipe(
    Effect.provide(k.databaseLayer()),
    Effect.provideService(k.Settings, { url: "db://test" }),
  );
  assert.equal(await run(effect), "db://test: select 1");
});
test("appLayer", async () => {
  assert.equal(await run(query.pipe(Effect.provide(k.appLayer("db://app")))), "db://app: select 1");
});
test("fullLayer", async () => {
  const effect = Effect.all([query, url]).pipe(Effect.provide(k.fullLayer("db://full")));
  assert.deepEqual(await run(effect), ["db://full: select 1", "db://full"]);
});
test("runQuery", async () => {
  assert.equal(await run(k.runQuery("select 2", "db://x")), "db://x: select 2");
});
test("prefixed", async () => {
  assert.equal(await run(k.prefixed("hello")), "> hello");
  const effect = k.prefixed("hello").pipe(Effect.provideService(k.Prefix, "$ "));
  assert.equal(await run(effect), "$ hello");
});
test("withPrefix", async () => {
  const read = Effect.gen(function* () {
    return yield* k.Prefix;
  });
  assert.equal(await run(k.withPrefix(read, "# ")), "# ");
  assert.equal(await run(read), "> ");
});
