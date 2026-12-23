import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import { test } from "node:test";

import * as k from "#kata/06-csv-stream.ts";

test("readCsv", async () => {
  const rows = await Array.fromAsync(
    k.readCsv(Readable.from(["name,a", "ge\nAnn,30\nBob,", "41\n"])),
  );
  assert.deepEqual(rows, [
    { name: "Ann", age: "30" },
    { name: "Bob", age: "41" },
  ]);
});
test("sumColumn", async () => {
  async function* rows() {
    yield { price: "10" };
    yield { price: "2.5" };
  }
  assert.equal(await k.sumColumn(rows(), "price"), 12.5);
});
test("csvToJsonLines", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kata-"));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  fs.writeFileSync(path.join(dir, "in.csv"), "name\nAnn\nBob\n");
  await k.csvToJsonLines(path.join(dir, "in.csv"), path.join(dir, "out.jsonl"));
  assert.equal(
    fs.readFileSync(path.join(dir, "out.jsonl"), "utf8"),
    '{"name":"Ann"}\n{"name":"Bob"}\n',
  );
});
