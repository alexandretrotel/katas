import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";

import { predictions, snippets } from "#kata/i01-event-loop.ts";

for (const name of Object.keys(snippets) as (keyof typeof snippets)[]) {
  test(name, () => {
    const type = name === "esModule" ? "module" : "commonjs";
    const output = execFileSync(process.execPath, [`--input-type=${type}`, "-e", snippets[name]], {
      encoding: "utf8",
    });
    // deepEqual, but without showing the answer
    const ok = JSON.stringify(output.trim().split("\n")) === JSON.stringify(predictions[name]);
    assert.ok(ok, `Your guess for "${name}" is not the right order`);
  });
}
