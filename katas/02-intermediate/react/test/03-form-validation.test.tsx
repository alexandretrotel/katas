import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import * as k from "#kata/03-form-validation.tsx";

test("validate", () => {
  expect(k.validate({ email: "ann@mail.com", password: "12345678" })).toEqual({});
  expect(k.validate({ email: "ann", password: "123" })).toEqual({
    email: "This is not an email",
    password: "Use 8 characters or more",
  });
});
test("Field", () => {
  const { rerender } = render(
    <k.Field label="City" name="city" value="Lyon" onChange={() => {}} />,
  );
  const input = screen.getByLabelText<HTMLInputElement>("City");
  expect([input.name, input.value, input.getAttribute("aria-invalid")]).toEqual([
    "city",
    "Lyon",
    "false",
  ]);
  expect(screen.queryByRole("alert")).toBeNull();
  rerender(<k.Field label="City" name="city" value="" onChange={() => {}} error="Too short" />);
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByRole("alert").textContent).toBe("Too short");
});
test("SignupForm", async () => {
  const onSignup = vi.fn();
  render(<k.SignupForm onSignup={onSignup} />);
  const errors = () => screen.queryAllByRole("alert").length;
  await userEvent.type(screen.getByLabelText("Email"), "ann");
  expect(errors(), "no error before the first submit").toBe(0);
  await userEvent.click(screen.getByRole("button"));
  expect(errors()).toBe(2);
  await userEvent.type(screen.getByLabelText("Email"), "@mail.com");
  expect(errors()).toBe(1);
  expect(onSignup).not.toHaveBeenCalled();
  await userEvent.type(screen.getByLabelText("Password"), "12345678");
  await userEvent.click(screen.getByRole("button"));
  expect(onSignup).toHaveBeenCalledWith({ email: "ann@mail.com", password: "12345678" });
});
