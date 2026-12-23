import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test, before, after } from "node:test";

import * as k from "#kata/02-fs.ts";

let dir: string;
before(() => (dir = fs.mkdtempSync(path.join(os.tmpdir(), "kata-"))));
after(() => fs.rmSync(dir, { recursive: true, force: true }));

test("readJson", async () => {
  fs.writeFileSync(path.join(dir, "a.json"), '{"port":3000}');
  assert.deepEqual(await k.readJson(path.join(dir, "a.json")), { port: 3000 });
});
test("writeNested", async () => {
  const file = path.join(dir, "x/y/z.txt");
  await k.writeNested(file, "hello");
  assert.equal(fs.readFileSync(file, "utf8"), "hello");
});
test("appendLine", async () => {
  const file = path.join(dir, "log.txt");
  await k.appendLine(file, "one");
  await k.appendLine(file, "two");
  assert.equal(fs.readFileSync(file, "utf8"), "one\ntwo\n");
});
test("exists", async () => {
  assert.equal(await k.exists(dir), true);
  assert.equal(await k.exists(path.join(dir, "nope")), false);
});
test("size", async () => {
  fs.writeFileSync(path.join(dir, "s.txt"), "héllo");
  assert.equal(await k.size(path.join(dir, "s.txt")), 6);
});
test("subfolders", async () => {
  const root = path.join(dir, "root");
  fs.mkdirSync(path.join(root, "b"), { recursive: true });
  fs.mkdirSync(path.join(root, "a"));
  fs.writeFileSync(path.join(root, "file.txt"), "");
  assert.deepEqual(await k.subfolders(root), ["a", "b"]);
});
test("removeFolder", async () => {
  const target = path.join(dir, "bye");
  fs.mkdirSync(path.join(target, "deep"), { recursive: true });
  await k.removeFolder(target);
  assert.equal(fs.existsSync(target), false);
  await k.removeFolder(target);
});
