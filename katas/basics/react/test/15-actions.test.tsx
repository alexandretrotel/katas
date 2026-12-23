import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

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
  expect([button.textContent, button.disabled]).toEqual(["Save", false]);
  await click();
  expect([button.textContent, button.disabled]).toEqual(["Saving...", true]);
  await act(async () => resolve());
  expect([button.textContent, button.disabled]).toEqual(["Save", false]);
});
test("Newsletter", async () => {
  const subscribe = async (previous: string, formData: FormData) =>
    `Thanks ${formData.get("email")}`;
  const { container } = render(<k.Newsletter subscribe={subscribe} />);
  expect(container.querySelector("p")?.textContent).toBe("");
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "ann@mail.com");
  await click();
  expect(container.querySelector("p")?.textContent).toBe("Thanks ann@mail.com");
});
test("LikeButton", async () => {
  const { promise, resolve } = Promise.withResolvers<number>();
  render(<k.LikeButton initialLikes={1} sendLike={() => promise} />);
  const button = screen.getByRole<HTMLButtonElement>("button");
  await click();
  expect([button.textContent, button.disabled]).toEqual(["1", true]);
  await act(async () => resolve(42));
  expect([button.textContent, button.disabled]).toEqual(["42", false]);
});
test("OptimisticLike", async () => {
  const { promise, resolve } = Promise.withResolvers<void>();
  render(<k.OptimisticLike likes={1} sendLike={() => promise} />);
  expect(screen.getByRole<HTMLButtonElement>("button").textContent).toBe("1");
  await click();
  expect(screen.getByRole<HTMLButtonElement>("button").textContent).toBe("2");
  await act(async () => resolve());
  expect(screen.getByRole<HTMLButtonElement>("button").textContent, "back to the likes prop").toBe(
    "1",
  );
});
