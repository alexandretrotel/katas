import assert from "node:assert/strict";
import os from "node:os";
import { test } from "node:test";

import * as k from "#kata/06-process-os.ts";

test("env", () => {
  process.env.KATA_X = "";
  assert.equal(k.env("KATA_X", "default"), "");
  assert.equal(k.env("KATA_MISSING", "default"), "default");
});
test("expandHome", () => {
  assert.equal(k.expandHome("~/notes.txt"), `${os.homedir()}/notes.txt`);
  assert.equal(k.expandHome("/etc/hosts"), "/etc/hosts");
});
test("machine", () =>
  assert.deepEqual(k.machine(), {
    cwd: process.cwd(),
    tmp: os.tmpdir(),
    cores: os.availableParallelism(),
  }));
test("heapMb", () => {
  const mb = k.heapMb();
  assert.ok(mb > 1 && mb < 1000, `got ${mb}`);
});
test("parseCli", () => {
  assert.deepEqual(k.parseCli(["--port", "8080", "-v", "src"]), {
    port: 8080,
    verbose: true,
    files: ["src"],
  });
  assert.deepEqual(k.parseCli([]), { port: 3000, verbose: false, files: [] });
});
test("duration", () => {
  const ms = k.duration(() => {
    const end = Date.now() + 20;
    while (Date.now() < end);
  });
  assert.ok(ms >= 15 && ms < 500, `got ${ms}`);
});
