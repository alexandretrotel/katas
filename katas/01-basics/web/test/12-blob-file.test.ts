import assert from "node:assert/strict";
import { resolveObjectURL } from "node:buffer";
import { test } from "node:test";

import * as k from "#kata/12-blob-file.ts";

test("csvFile", async () => {
  const file = k.csvFile("users.csv", [
    ["name", "age"],
    ["Ann", "30"],
  ]);
  assert.ok(file instanceof File, "it is not a File");
  assert.deepEqual([file.name, file.type], ["users.csv", "text/csv"]);
  assert.equal(await file.text(), "name,age\nAnn,30");
});
test("isGoodImage", () => {
  const image = new File(["12345"], "a.png", { type: "image/png" });
  assert.equal(k.isGoodImage(image, 5), true);
  assert.equal(k.isGoodImage(image, 4), false);
  assert.equal(k.isGoodImage(new File(["1"], "a.png", { type: "text/plain" }), 5), false);
});
test("firstText", async () => {
  assert.equal(await k.firstText(new Blob(["hello ", "world"]), 8), "hello wo");
  assert.equal(await k.firstText(new Blob(["hi"]), 8), "hi");
});
test("toDataUrl", async () => {
  const blob = new Blob(["hi"], { type: "text/plain" });
  assert.equal(await k.toDataUrl(blob), "data:text/plain;base64,aGk=");
});
test("withUrl", async () => {
  const urls: string[] = [];
  const read = async (url: string) => {
    urls.push(url);
    return resolveObjectURL(url)?.text();
  };
  assert.equal(await k.withUrl(new Blob(["hi"]), read), "hi");
  const fail = async (url: string) => {
    urls.push(url);
    throw new Error("broken");
  };
  await assert.rejects(k.withUrl(new Blob(["hi"]), fail), { message: "broken" });
  assert.equal(urls.length, 2);
  assert.ok(!urls.some((url) => resolveObjectURL(url)), "a URL is not free");
});
