import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../../setup/dom.ts";
import * as k from "#kata/03-forms.ts";

const form = (html: string) => {
  document.body.innerHTML = `<form>${html}</form>`;
  return document.forms[0]!;
};
const inputs = (html: string) => [...form(html).querySelectorAll("input")];

test("readForm", () => {
  const html = `<input name="email" value="ann@x.dev"><input name="city" value="Lyon"><input>`;
  assert.deepEqual(k.readForm(form(html)), { email: "ann@x.dev", city: "Lyon" });
});
test("readChoices", () => {
  const box = (value: string, checked = "") =>
    `<input type="checkbox" name="tag" value="${value}" ${checked}>`;
  const html = box("js", "checked") + box("rust") + box("css", "checked");
  assert.deepEqual(k.readChoices(form(html), "tag"), ["js", "css"]);
  assert.deepEqual(k.readChoices(form(html), "other"), []);
});
test("fillForm", () => {
  const element = form(`<input name="email"><input name="city" value="Lyon">`);
  k.fillForm(element, { email: "ann@x.dev", unknown: "x" });
  const values = [...element.querySelectorAll("input")].map((input) => input.value);
  assert.deepEqual(values, ["ann@x.dev", "Lyon"]);
});
test("problemOf", () => {
  const [empty, wrong, good, optional] = inputs(
    `<input required><input type="email" value="ann"><input type="email" value="ann@x.dev" required><input>`,
  );
  assert.equal(k.problemOf(empty!), "missing");
  assert.equal(k.problemOf(wrong!), "invalid");
  assert.equal(k.problemOf(good!), null);
  assert.equal(k.problemOf(optional!), null);
});
test("checkSame", () => {
  const [password, confirm] = inputs(`<input value="abc"><input value="abd">`);
  k.checkSame(password!, confirm!);
  assert.equal(confirm!.validationMessage, "Not the same password");
  confirm!.value = "abc";
  k.checkSame(password!, confirm!);
  assert.equal(confirm!.checkValidity(), true, "the error is still there");
});
