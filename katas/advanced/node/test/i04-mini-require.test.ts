import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test, before, after } from "node:test";

import * as k from "#kata/i04-mini-require.ts";

declare global {
  var kataRuns: number | undefined; // counter.js adds 1
}

let dir: string;
before(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "kata-"));
  const write = (name: string, code: string) => fs.writeFileSync(path.join(dir, name), code);
  fs.mkdirSync(path.join(dir, "lib"));
  write("lib/index.js", "exports.name = 'lib';");
  write("config.json", '{"port":1}');
  write(
    "main.js",
    "module.exports = { lib: require('./lib').name, port: require('./config').port, here: __filename };",
  );
  write("counter.js", "globalThis.kataRuns = (globalThis.kataRuns ?? 0) + 1;");
  write("twice.js", "require('./counter'); require('./counter.js');");
  write("a.js", "exports.early = 1; exports.fromB = require('./b').seen; exports.late = 2;");
  write("b.js", "const a = require('./a'); exports.seen = Object.keys(a).join();");
});
after(() => fs.rmSync(dir, { recursive: true }));

test("resolveFile", () => {
  assert.equal(k.resolveFile(path.join(dir, "main")), path.join(dir, "main.js"));
  assert.equal(k.resolveFile(path.join(dir, "lib")), path.join(dir, "lib/index.js"));
  assert.throws(() => k.resolveFile(path.join(dir, "nope")), /Cannot find module/);
});
test("load: require, json, __filename", () =>
  assert.deepEqual(k.load(path.join(dir, "main")), {
    lib: "lib",
    port: 1,
    here: path.join(dir, "main.js"),
  }));
test("load: the cache avoids a second run", () => {
  k.load(path.join(dir, "twice"));
  assert.equal(globalThis.kataRuns, 1);
});
test("load: a cycle sees the exports as they are now", () =>
  assert.deepEqual(k.load(path.join(dir, "a")), { early: 1, fromB: "early", late: 2 }));
