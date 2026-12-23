import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import zlib from "node:zlib";

import * as k from "#kata/11-zlib.ts";

const text = "abc".repeat(1000);
test("compress", async () => {
  const out = await k.compress(text);
  assert.ok(out.length < 100);
  assert.equal(zlib.gunzipSync(out).toString(), text);
});
test("decompress", async () => assert.equal(await k.decompress(zlib.gzipSync(text)), text));
test("gzipFile", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kata-"));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  fs.writeFileSync(path.join(dir, "big.log"), text);
  const out = await k.gzipFile(path.join(dir, "big.log"));
  assert.equal(out, path.join(dir, "big.log.gz"));
  assert.equal(zlib.gunzipSync(fs.readFileSync(out)).toString(), text);
});
