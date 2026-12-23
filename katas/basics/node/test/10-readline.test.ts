import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import { test } from "node:test";

import * as k from "#kata/10-readline.ts";

test("readLines (one line is cut between two chunks)", async () =>
  assert.deepEqual(await k.readLines(Readable.from(["one\ntw", "o\nthree"])), [
    "one",
    "two",
    "three",
  ]));
test("grep", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kata-"));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const file = path.join(dir, "app.log");
  fs.writeFileSync(file, "ok\nan error\nok\nerror again\n");
  assert.deepEqual(await k.grep(file, "error"), ["2: an error", "4: error again"]);
});
