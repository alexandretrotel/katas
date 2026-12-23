import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/05-middleware.ts";

test("compose", async () => {
  const step =
    (name: string): k.Middleware<{ log: string[] }> =>
    async (ctx, next) => {
      ctx.log.push(`+${name}`);
      await next();
      ctx.log.push(`-${name}`);
    };
  const ctx: { log: string[] } = { log: [] };
  await k.compose([step("a"), step("b")])(ctx);
  assert.deepEqual(ctx.log, ["+a", "+b", "-b", "-a"]);
});
test("handleErrors", async () => {
  const ctx = { status: 200, headers: {} };
  await k.handleErrors(ctx, async () => {
    throw new Error("broken");
  });
  assert.deepEqual(ctx, { status: 500, headers: {}, body: { error: "broken" } });
  const fine = { status: 200, headers: {} };
  await k.handleErrors(fine, async () => {});
  assert.deepEqual(fine, { status: 200, headers: {} });
});
test("requireToken", async () => {
  const call = async (authorization: string | undefined) => {
    const ctx = { status: 200, headers: { authorization }, reached: false };
    await k.requireToken("abc")(ctx, async () => {
      ctx.reached = true;
    });
    return [ctx.status, ctx.reached];
  };
  assert.deepEqual(await call("Bearer abc"), [200, true]);
  assert.deepEqual(await call("Bearer x"), [401, false]);
  assert.deepEqual(await call(undefined), [401, false]);
});
