import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import * as k from "#kata/11-use-reducer.tsx";

test("cartReducer", () => {
  const cart = Object.freeze({ coffee: 1, tea: 1 });
  expect(k.cartReducer(cart, { type: "add", product: "coffee" })).toEqual({ coffee: 2, tea: 1 });
  expect(k.cartReducer(cart, { type: "add", product: "milk" })).toEqual({
    coffee: 1,
    tea: 1,
    milk: 1,
  });
  expect(k.cartReducer(cart, { type: "remove", product: "tea" })).toEqual({ coffee: 1 });
  expect(k.cartReducer(cart, { type: "clear" })).toEqual({});
  // @ts-expect-error: TypeScript already refuses this action, but not JavaScript.
  expect(() => k.cartReducer(cart, { type: "???" })).toThrow();
});
test("Cart", async () => {
  const { container } = render(<k.Cart />);
  const count = () => container.querySelector("p")?.textContent;
  expect(count()).toBe("0");
  await userEvent.click(screen.getByRole("button", { name: "Add coffee" }));
  await userEvent.click(screen.getByRole("button", { name: "Add coffee" }));
  expect(count()).toBe("2");
  await userEvent.click(screen.getByRole("button", { name: "Clear" }));
  expect(count()).toBe("0");
});
