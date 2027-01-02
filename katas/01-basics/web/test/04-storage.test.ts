import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

import "../../../../setup/dom.ts";
import * as k from "#kata/04-storage.ts";

beforeEach(() => localStorage.clear());

test("save", () => {
  k.save("user", { name: "Ann" });
  assert.equal(localStorage.getItem("user"), `{"name":"Ann"}`);
});
test("load", () => {
  localStorage.setItem("user", `{"name":"Ann"}`);
  localStorage.setItem("zero", "0");
  localStorage.setItem("broken", "{oops");
  assert.deepEqual(k.load("user", null), { name: "Ann" });
  assert.equal(k.load("zero", 5), 0);
  assert.equal(k.load("missing", 5), 5);
  assert.equal(k.load("broken", 5), 5);
});
test("clearPrefix", () => {
  for (const key of ["cart:1", "cart:2", "cart:3", "user", "my-cart:1"])
    localStorage.setItem(key, "x");
  k.clearPrefix("cart:");
  assert.deepEqual(Object.keys(localStorage).sort(), ["my-cart:1", "user"]);
});
test("onOtherTab", () => {
  const values: (string | null)[] = [];
  const change = (key: string, newValue: string | null) =>
    window.dispatchEvent(new StorageEvent("storage", { key, newValue }));
  const stop = k.onOtherTab("theme", (value) => values.push(value));
  change("theme", "dark");
  change("other", "x");
  change("theme", null);
  assert.deepEqual(values, ["dark", null]);
  stop();
  change("theme", "light");
  assert.equal(values.length, 2, "the listener is still there");
});
