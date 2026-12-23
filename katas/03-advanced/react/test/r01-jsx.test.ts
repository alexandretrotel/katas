import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/r01-jsx.ts";

const $$typeof = Symbol.for("react.transitional.element");
const el = (type: k.Element["type"], props: k.Props): k.Element => ({
  $$typeof,
  type,
  key: null,
  props,
});

test("jsx", () => {
  assert.deepEqual(k.jsx("h1", { children: "Hi" }), {
    $$typeof,
    type: "h1",
    key: null,
    props: { children: "Hi" },
  });
  assert.equal(k.jsx("li", {}, "a").key, "a");
});
test("isElement", () => {
  assert.equal(k.isElement(el("a", {})), true);
  assert.equal(k.isElement(JSON.parse(JSON.stringify(el("a", {})))), false);
  assert.equal(k.isElement(null), false);
});
test("render", () => {
  assert.equal(
    k.render(el("p", { className: "x", children: ["n = ", 0, null, false] })),
    '<p class="x">n = 0</p>',
  );
  const Hello = ({ name }: { name: string }) =>
    el(k.Fragment, { children: [el("b", { children: name }), "!"] });
  assert.equal(
    k.render(el("div", { children: el(Hello, { name: "Ann" }) })),
    "<div><b>Ann</b>!</div>",
  );
});
