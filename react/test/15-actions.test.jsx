import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import * as k from "#kata/15-actions.jsx";

const click = () => act(async () => fireEvent.click(screen.getByRole("button")));

test("SubmitButton", async () => {
  const { promise, resolve } = Promise.withResolvers();
  render(<form action={() => promise}><k.SubmitButton /></form>);
  const button = screen.getByRole("button");
  expect([button.textContent, button.disabled]).toEqual(["Save", false]);
  await click();
  expect([button.textContent, button.disabled]).toEqual(["Saving...", true]);
  await act(async () => resolve());
  expect([button.textContent, button.disabled]).toEqual(["Save", false]);
});
test("Newsletter", async () => {
  const subscribe = async (previous, formData) => `Thanks ${formData.get("email")}`;
  const { container } = render(<k.Newsletter subscribe={subscribe} />);
  expect(container.querySelector("p").textContent).toBe("");
  await userEvent.type(screen.getByRole("textbox"), "ann@mail.com");
  await click();
  expect(container.querySelector("p").textContent).toBe("Thanks ann@mail.com");
});
test("LikeButton", async () => {
  const { promise, resolve } = Promise.withResolvers();
  render(<k.LikeButton initialLikes={1} sendLike={() => promise} />);
  const button = screen.getByRole("button");
  await click();
  expect([button.textContent, button.disabled]).toEqual(["1", true]);
  await act(async () => resolve(42));
  expect([button.textContent, button.disabled]).toEqual(["42", false]);
});
test("OptimisticLike", async () => {
  const { promise, resolve } = Promise.withResolvers();
  render(<k.OptimisticLike likes={1} sendLike={() => promise} />);
  expect(screen.getByRole("button").textContent).toBe("1");
  await click();
  expect(screen.getByRole("button").textContent).toBe("2");
  await act(async () => resolve());
  expect(screen.getByRole("button").textContent, "back to the likes prop").toBe("1");
});
