import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/r05-work-loop.ts";

const Placement = 0b010;
const Update = 0b100;
test("completeWork", () => {
  const child = k.createFiber("child", Update);
  child.subtreeFlags = Placement;
  const parent = k.createFiber("parent", 0, [child, k.createFiber("other")]);
  k.completeWork(parent);
  assert.equal(parent.subtreeFlags, Placement | Update);
});
test("workLoop", () => {
  const header = k.createFiber("Header");
  const list = k.createFiber("List", 0, [
    k.createFiber("Item1", Update),
    k.createFiber("Item2", Placement),
  ]);
  const app = k.createFiber("App", 0, [header, list]);
  assert.deepEqual(k.workLoop(app), [
    "begin App",
    "begin Header",
    "complete Header",
    "begin List",
    "begin Item1",
    "complete Item1",
    "begin Item2",
    "complete Item2",
    "complete List",
    "complete App",
  ]);
  assert.equal(app.subtreeFlags, Placement | Update);
  assert.equal(header.subtreeFlags, 0);
});
