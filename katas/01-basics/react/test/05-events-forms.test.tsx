import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/05-events-forms.tsx";

test("LoginForm", async () => {
  const onLogin = mock.fn();
  let prevented;
  render(
    <div onSubmit={(event) => (prevented = event.defaultPrevented)}>
      <k.LoginForm onLogin={onLogin} />
    </div>,
  );
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "ann@mail.com");
  await userEvent.click(screen.getByRole<HTMLButtonElement>("button"));
  assert.deepEqual(
    onLogin.mock.calls.map((call) => call.arguments),
    [["ann@mail.com"]],
  );
  assert.equal(prevented, true, "the page would reload");
});
test("ClearableInput", async () => {
  render(<k.ClearableInput />);
  const input = screen.getByRole<HTMLInputElement>("textbox");
  await userEvent.type(input, "hello");
  assert.equal(input.value, "hello");
  await userEvent.type(input, "{Escape}");
  assert.equal(input.value, "");
});
test("Terms", async () => {
  render(<k.Terms />);
  assert.equal(screen.getByRole<HTMLButtonElement>("button").disabled, true);
  await userEvent.click(screen.getByRole("checkbox"));
  assert.equal(screen.getByRole<HTMLButtonElement>("button").disabled, false);
});
test("Row", async () => {
  const onOpen = mock.fn();
  const onDelete = mock.fn();
  const { container } = render(<k.Row onOpen={onOpen} onDelete={onDelete} />);
  await userEvent.click(screen.getByRole<HTMLButtonElement>("button"));
  assert.equal(onDelete.mock.callCount(), 1);
  assert.equal(onOpen.mock.callCount(), 0);
  await userEvent.click(container.firstElementChild!);
  assert.equal(onOpen.mock.callCount(), 1);
});
