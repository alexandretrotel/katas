import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import * as k from "#kata/05-events-forms.tsx";

test("LoginForm", async () => {
  const onLogin = vi.fn();
  let prevented;
  render(
    <div onSubmit={(event) => (prevented = event.defaultPrevented)}>
      <k.LoginForm onLogin={onLogin} />
    </div>,
  );
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "ann@mail.com");
  await userEvent.click(screen.getByRole<HTMLButtonElement>("button"));
  expect(onLogin).toHaveBeenCalledWith("ann@mail.com");
  expect(prevented, "the page would reload").toBe(true);
});
test("ClearableInput", async () => {
  render(<k.ClearableInput />);
  const input = screen.getByRole<HTMLInputElement>("textbox");
  await userEvent.type(input, "hello");
  expect(input.value).toBe("hello");
  await userEvent.type(input, "{Escape}");
  expect(input.value).toBe("");
});
test("Terms", async () => {
  render(<k.Terms />);
  expect(screen.getByRole<HTMLButtonElement>("button").disabled).toBe(true);
  await userEvent.click(screen.getByRole("checkbox"));
  expect(screen.getByRole<HTMLButtonElement>("button").disabled).toBe(false);
});
test("Row", async () => {
  const onOpen = vi.fn();
  const onDelete = vi.fn();
  const { container } = render(<k.Row onOpen={onOpen} onDelete={onDelete} />);
  await userEvent.click(screen.getByRole<HTMLButtonElement>("button"));
  expect(onDelete).toHaveBeenCalledTimes(1);
  expect(onOpen).not.toHaveBeenCalled();
  await userEvent.click(container.firstElementChild!);
  expect(onOpen).toHaveBeenCalledTimes(1);
});
