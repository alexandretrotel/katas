import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/r06-keys.ts";

test("diffKeys", () =>
  assert.deepEqual(k.diffKeys(["a", "b", "c"], ["z", "c", "a"]), {
    kept: ["c", "a"],
    added: ["z"],
    removed: ["b"],
  }));
test("changedWithIndexKeys", () => {
  assert.deepEqual(k.changedWithIndexKeys(["a", "b"], ["z", "a", "b"]), ["z", "a", "b"]);
  assert.deepEqual(k.changedWithIndexKeys(["a", "b"], ["a", "b", "c"]), ["c"]);
});
test("movedKeys", () => {
  assert.deepEqual(k.movedKeys(["a", "b", "c"], ["c", "a", "b"]), ["a", "b"]);
  assert.deepEqual(k.movedKeys(["a", "b", "c"], ["b", "c", "a"]), ["a"]);
  assert.deepEqual(k.movedKeys(["a", "b"], ["z", "a", "b"]), []);
});
