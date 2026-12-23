import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/r04-lanes.ts";

test("mergeLanes", () => assert.equal(k.mergeLanes(0b0010, 0b1000), 0b1010));
test("includesSomeLane", () => {
  assert.equal(k.includesSomeLane(0b1010, 0b0010), true);
  assert.equal(k.includesSomeLane(0b1010, 0b0101), false);
});
test("removeLanes", () => {
  assert.equal(k.removeLanes(0b1010, 0b0010), 0b1000);
  assert.equal(k.removeLanes(0b1010, 0b0001), 0b1010);
});
test("getHighestPriorityLane", () =>
  assert.equal(k.getHighestPriorityLane(0b1010_0000), 0b0010_0000));
test("renderOrder", () =>
  assert.deepEqual(k.renderOrder(0b1010_0010), [k.SyncLane, k.DefaultLane, k.TransitionLane]));
