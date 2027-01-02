import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/03-form-validation.tsx";

test("validate", () => {
  assert.deepEqual(k.validate({ email: "ann@mail.com", password: "12345678" }), {});
  assert.deepEqual(k.validate({ email: "ann", password: "123" }), {
    email: "This is not an email",
    password: "Use 8 characters or more",
  });
});
test("Field", () => {
  const { rerender } = render(
    <k.Field label="City" name="city" value="Lyon" onChange={() => {}} />,
  );
  const input = screen.getByLabelText<HTMLInputElement>("City");
  assert.deepEqual(
    [input.name, input.value, input.getAttribute("aria-invalid")],
    ["city", "Lyon", "false"],
  );
  assert.equal(screen.queryAllByRole("alert").length, 0);
  rerender(<k.Field label="City" name="city" value="" onChange={() => {}} error="Too short" />);
  assert.equal(input.getAttribute("aria-invalid"), "true");
  assert.equal(screen.getByRole("alert").textContent, "Too short");
});
test("SignupForm", async () => {
  const onSignup = mock.fn();
  render(<k.SignupForm onSignup={onSignup} />);
  const errors = () => screen.queryAllByRole("alert").length;
  await userEvent.type(screen.getByLabelText("Email"), "ann");
  assert.equal(errors(), 0, "no error before the first submit");
  await userEvent.click(screen.getByRole("button"));
  assert.equal(errors(), 2);
  await userEvent.type(screen.getByLabelText("Email"), "@mail.com");
  assert.equal(errors(), 1);
  assert.equal(onSignup.mock.callCount(), 0);
  await userEvent.type(screen.getByLabelText("Password"), "12345678");
  await userEvent.click(screen.getByRole("button"));
  assert.deepEqual(
    onSignup.mock.calls.map((call) => call.arguments),
    [[{ email: "ann@mail.com", password: "12345678" }]],
  );
});
