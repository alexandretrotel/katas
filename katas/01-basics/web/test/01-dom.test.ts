import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../../setup/dom.ts";
import * as k from "#kata/01-dom.ts";

const page = (html: string) => {
  document.body.innerHTML = html;
  return document.body.firstElementChild as HTMLElement;
};

test("findTexts", () => {
  const menu = page(`<nav><a class="on">Home</a><a>Blog</a><p><a class="on">About</a></p></nav>`);
  assert.deepEqual(k.findTexts(menu, "a.on"), ["Home", "About"]);
  assert.deepEqual(k.findTexts(menu, "button"), []);
});
test("createCard", () => {
  const html = k.createCard("Hi", "<b>text</b>").outerHTML;
  const text = "&lt;b&gt;text&lt;/b&gt;";
  assert.equal(html, `<article class="card"><h2>Hi</h2><p>${text}</p></article>`);
});
test("renderList", () => {
  const list = page("<ul><li>old</li></ul>") as HTMLUListElement;
  k.renderList(list, ["a", "<i>"]);
  assert.equal(list.innerHTML, "<li>a</li><li>&lt;i&gt;</li>");
  k.renderList(list, []);
  assert.equal(list.innerHTML, "");
});
test("setActive", () => {
  const menu = page(`<nav><a class="big active"></a><a class="big"></a></nav>`);
  const classes = () => [...menu.children].map((child) => child.className);
  k.setActive(menu, menu.children[1]!);
  assert.deepEqual(classes(), ["big", "big active"]);
  k.setActive(menu, menu.children[1]!);
  assert.deepEqual(classes(), ["big", "big active"]);
});
test("rowId", () => {
  const list = page(`<ul><li data-id="42"><button><b>Delete</b></button></li></ul>`);
  assert.equal(k.rowId(list.querySelector("b")!), "42");
  assert.equal(k.rowId(list.querySelector("li")!), "42");
  assert.equal(k.rowId(list), undefined);
});
