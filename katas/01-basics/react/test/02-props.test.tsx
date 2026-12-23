import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import * as k from "#kata/02-props.tsx";

test("Badge", () => {
  const { container, rerender } = render(<k.Badge />);
  expect(container.innerHTML).toBe('<span class="badge info">New</span>');
  rerender(<k.Badge color="error" text="Old" />);
  expect(container.innerHTML).toBe('<span class="badge error">Old</span>');
});
test("Card", () => {
  const { container } = render(
    <k.Card title="Hi">
      <p>Text</p>
    </k.Card>,
  );
  expect(container.innerHTML).toBe("<section><h2>Hi</h2><p>Text</p></section>");
});
test("Button", async () => {
  const onClick = vi.fn();
  const { rerender } = render(
    <k.Button onClick={onClick} type="submit">
      Save
    </k.Button>,
  );
  const button = screen.getByRole<HTMLButtonElement>("button", { name: "Save" });
  expect([button.className, button.type]).toEqual(["button", "submit"]);
  await userEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
  rerender(<k.Button disabled>Save</k.Button>);
  expect(button.disabled).toBe(true);
});
test("Layout", () => {
  const { container } = render(<k.Layout menu={<a href="/">Home</a>}>content</k.Layout>);
  expect(container.innerHTML).toBe(
    '<div><nav><a href="/">Home</a></nav><main>content</main></div>',
  );
});
