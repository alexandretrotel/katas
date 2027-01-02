import assert from "node:assert/strict";
import { test } from "node:test";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/12-context.tsx";

test("Hello", () => {
  const { container } = render(<k.Hello />);
  assert.equal(container.innerHTML, "<p>Hello</p>");
});
test("French", () => {
  const { container } = render(
    <k.French>
      <k.Hello />
    </k.French>,
  );
  assert.equal(container.innerHTML, "<p>Bonjour</p>");
});
test("ThemeProvider and useTheme", async () => {
  const ThemeButton = () => {
    const { theme, toggle } = k.useTheme();
    return <button onClick={toggle}>{theme}</button>;
  };
  render(
    <k.ThemeProvider>
      <ThemeButton />
    </k.ThemeProvider>,
  );
  const button = screen.getByRole("button");
  assert.equal(button.textContent, "light");
  await userEvent.click(button);
  assert.equal(button.textContent, "dark");
  await userEvent.click(button);
  assert.equal(button.textContent, "light");
});
test("useTheme without a provider", () => {
  const Lost = () => k.useTheme().theme;
  assert.throws(() => render(<Lost />), /ThemeProvider/);
});
