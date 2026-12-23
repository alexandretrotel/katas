import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";

import * as k from "#kata/14-child-process.ts";

const node = process.execPath;
test("run", async () => {
  assert.equal(await k.run(node, ["-p", "'a' + 'b'"]), "ab");
  await assert.rejects(k.run(node, ["-e", "process.exit(1)"]));
});
test("exitCode", async () => {
  assert.equal(await k.exitCode(node, ["-e", ""]), 0);
  assert.equal(await k.exitCode(node, ["-e", "process.exit(3)"]), 3);
});
test("pipeInto", async () =>
  assert.equal(await k.pipeInto("cat", [], "é".repeat(100_000)), "é".repeat(100_000)));
test("askChild", async () =>
  assert.equal(
    await k.askChild(path.join(import.meta.dirname, "fixtures/double-child.ts"), 21),
    42,
  ));
