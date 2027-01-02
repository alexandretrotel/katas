import assert from "node:assert/strict";
import { test } from "node:test";

import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/15-actions.tsx";

const click = () => act(async () => fireEvent.click(screen.getByRole<HTMLButtonElement>("button")));

test("SubmitButton", async () => {
  const { promise, resolve } = Promise.withResolvers<void>();
  render(
    <form action={() => promise}>
      <k.SubmitButton />
    </form>,
  );
  const button = screen.getByRole<HTMLButtonElement>("button");
  assert.deepEqual([button.textContent, button.disabled], ["Save", false]);
  await click();
  assert.deepEqual([button.textContent, button.disabled], ["Saving...", true]);
  await act(async () => resolve());
  assert.deepEqual([button.textContent, button.disabled], ["Save", false]);
});
test("Newsletter", async () => {
  const subscribe = async (previous: string, formData: FormData) =>
    `Thanks ${formData.get("email")}`;
  const { container } = render(<k.Newsletter subscribe={subscribe} />);
  assert.equal(container.querySelector("p")?.textContent, "");
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "ann@mail.com");
  await click();
  assert.equal(container.querySelector("p")?.textContent, "Thanks ann@mail.com");
});
test("LikeButton", async () => {
  const { promise, resolve } = Promise.withResolvers<number>();
  render(<k.LikeButton initialLikes={1} sendLike={() => promise} />);
  const button = screen.getByRole<HTMLButtonElement>("button");
  await click();
  assert.deepEqual([button.textContent, button.disabled], ["1", true]);
  await act(async () => resolve(42));
  assert.deepEqual([button.textContent, button.disabled], ["42", false]);
});
test("OptimisticLike", async () => {
  const { promise, resolve } = Promise.withResolvers<void>();
  render(<k.OptimisticLike likes={1} sendLike={() => promise} />);
  assert.equal(screen.getByRole<HTMLButtonElement>("button").textContent, "1");
  await click();
  assert.equal(screen.getByRole<HTMLButtonElement>("button").textContent, "2");
  await act(async () => resolve());
  assert.equal(
    screen.getByRole<HTMLButtonElement>("button").textContent,
    "1",
    "back to the likes prop",
  );
});
