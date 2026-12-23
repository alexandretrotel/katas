import assert from "node:assert/strict";
import crypto from "node:crypto";
import { test } from "node:test";

import * as k from "#kata/12-crypto.ts";

const hmac = crypto.createHmac("sha256", "key").update("body").digest("hex");
test("sha256", () =>
  assert.equal(
    k.sha256("abc"),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
  ));
test("newId", () => {
  assert.match(k.newId(), /^[0-9a-f]{8}-[0-9a-f]{4}-4/);
  assert.notEqual(k.newId(), k.newId());
});
test("newToken", () => {
  assert.equal(Buffer.from(k.newToken(32), "base64url").length, 32);
  assert.notEqual(k.newToken(32), k.newToken(32));
});
test("sign", () => assert.equal(k.sign("body", "key"), hmac));
test("verify", () => {
  assert.equal(k.verify("body", "key", hmac), true);
  assert.equal(k.verify("body!", "key", hmac), false);
  assert.equal(k.verify("body", "key", "short"), false);
});
test("derive", async () =>
  assert.equal(
    await k.derive("password", "salt"),
    crypto.scryptSync("password", "salt", 64).toString("hex"),
  ));
