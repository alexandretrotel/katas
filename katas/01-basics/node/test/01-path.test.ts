import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/01-path.ts";

test("extension", () => {
  assert.equal(k.extension("photo.min.jpg"), ".jpg");
  assert.equal(k.extension("Makefile"), "");
});
test("nameWithoutExtension", () => assert.equal(k.nameWithoutExtension("/a/b/photo.jpg"), "photo"));
test("sibling", () => assert.equal(k.sibling("/a/b/index.js", "utils.js"), "/a/b/utils.js"));
test("changeExtension", () => assert.equal(k.changeExtension("/a/b/app.ts", ".js"), "/a/b/app.js"));
test("fromTo", () => assert.equal(k.fromTo("/a/b", "/a/c/d.js"), "../c/d.js"));
test("isInside", () => {
  assert.equal(k.isInside("/srv/files", "img/a.png"), true);
  assert.equal(k.isInside("/srv/files", "."), true);
  assert.equal(k.isInside("/srv/files", "../../etc/passwd"), false);
  assert.equal(k.isInside("/srv/files", "../files-secret/a"), false);
});
