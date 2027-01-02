import assert from "node:assert/strict";
import { test } from "node:test";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/11-use-reducer.tsx";

test("cartReducer", () => {
  const cart = Object.freeze({ coffee: 1, tea: 1 });
  assert.deepEqual(k.cartReducer(cart, { type: "add", product: "coffee" }), { coffee: 2, tea: 1 });
  assert.deepEqual(k.cartReducer(cart, { type: "add", product: "milk" }), {
    coffee: 1,
    tea: 1,
    milk: 1,
  });
  assert.deepEqual(k.cartReducer(cart, { type: "remove", product: "tea" }), { coffee: 1 });
  assert.deepEqual(k.cartReducer(cart, { type: "clear" }), {});
  // @ts-expect-error
  assert.throws(() => k.cartReducer(cart, { type: "???" }));
});
test("Cart", async () => {
  const { container } = render(<k.Cart />);
  const count = () => container.querySelector("p")?.textContent;
  assert.equal(count(), "0");
  await userEvent.click(screen.getByRole("button", { name: "Add coffee" }));
  await userEvent.click(screen.getByRole("button", { name: "Add coffee" }));
  assert.equal(count(), "2");
  await userEvent.click(screen.getByRole("button", { name: "Clear" }));
  assert.equal(count(), "0");
});
