import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import * as k from "#kata/12-context.tsx";

test("Hello", () => {
  const { container } = render(<k.Hello />);
  expect(container.innerHTML).toBe("<p>Hello</p>");
});
test("French", () => {
  const { container } = render(
    <k.French>
      <k.Hello />
    </k.French>,
  );
  expect(container.innerHTML).toBe("<p>Bonjour</p>");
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
  expect(button.textContent).toBe("light");
  await userEvent.click(button);
  expect(button.textContent).toBe("dark");
  await userEvent.click(button);
  expect(button.textContent).toBe("light");
});
test("useTheme without a provider", () => {
  const Lost = () => k.useTheme().theme;
  expect(() => render(<Lost />)).toThrow(/ThemeProvider/);
});
