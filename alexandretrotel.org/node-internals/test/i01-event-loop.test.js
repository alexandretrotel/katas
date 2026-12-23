import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { predictions, snippets } from "#kata/i01-event-loop.js";

for (const [name, code] of Object.entries(snippets)) {
  test(name, () => {
    const type = name === "esModule" ? "module" : "commonjs";
    const output = execFileSync(process.execPath, [`--input-type=${type}`, "-e", code], { encoding: "utf8" });
    // deepEqual, but without showing the answer
    const ok = JSON.stringify(output.trim().split("\n")) === JSON.stringify(predictions[name]);
    assert.ok(ok, `Your guess for "${name}" is not the right order`);
  });
}
