import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import { test } from "node:test";

import * as k from "#kata/09-streams.ts";

test("fromArray", async () =>
  assert.deepEqual(await k.fromArray(["a", "b"]).toArray(), ["a", "b"]));
test("countBytes", async () =>
  assert.equal(await k.countBytes(Readable.from([Buffer.from("abc"), Buffer.from("é")])), 5));
test("upperCase", async () => {
  const chunks = await Readable.from(["ab", "c"]).pipe(k.upperCase()).toArray();
  assert.equal(chunks.join(""), "ABC");
});
test("copyUpperCase", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kata-"));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  fs.writeFileSync(path.join(dir, "in"), "hello");
  await k.copyUpperCase(path.join(dir, "in"), path.join(dir, "out"));
  assert.equal(fs.readFileSync(path.join(dir, "out"), "utf8"), "HELLO");
  await assert.rejects(k.copyUpperCase(path.join(dir, "missing"), path.join(dir, "out2")), {
    code: "ENOENT",
  });
});
