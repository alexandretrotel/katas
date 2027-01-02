import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/15-web-crypto.ts";

const hmac = { name: "HMAC", hash: "SHA-256" };
const encode = (text: string) => new TextEncoder().encode(text);
const newKey = () =>
  crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);

test("randomHex", () => {
  assert.match(k.randomHex(16), /^[0-9a-f]{32}$/);
  assert.notEqual(k.randomHex(16), k.randomHex(16));
});
test("sha256", async () =>
  assert.equal(
    await k.sha256("hello"),
    "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
  ));
test("hmacKey", async () => {
  const key = await k.hmacKey("secret");
  assert.equal(key.extractable, false);
  assert.deepEqual([...key.usages].sort(), ["sign", "verify"]);
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", key, encode("hello")));
  assert.equal(
    signature.toHex(),
    "88aab3ede8d3adf94d26ab90d3bafd4a2083070c3bcce9c014ee04a443847c0b",
  );
});
test("isSigned", async () => {
  const key = await crypto.subtle.importKey("raw", encode("secret"), hmac, false, [
    "sign",
    "verify",
  ]);
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", key, encode("hello")));
  assert.equal(await k.isSigned(key, "hello", signature), true);
  assert.equal(await k.isSigned(key, "hello!", signature), false);
});
test("encrypt", async () => {
  const key = await newKey();
  const { iv, data } = await k.encrypt(key, "hello");
  assert.equal(iv.length, 12);
  const clear = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
  assert.equal(new TextDecoder().decode(clear), "hello");
  assert.notDeepEqual((await k.encrypt(key, "hello")).iv, iv, "the iv must be new each time");
});
test("decrypt", async () => {
  const key = await newKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encode("hello"));
  assert.equal(await k.decrypt(key, { iv, data }), "hello");
  const changed = new Uint8Array(data.slice(0));
  changed[0]! ^= 1;
  await assert.rejects(k.decrypt(key, { iv, data: changed.buffer }), { name: "OperationError" });
});
