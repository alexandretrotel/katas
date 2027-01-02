import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/02-props.tsx";

test("Badge", () => {
  const { container, rerender } = render(<k.Badge />);
  assert.equal(container.innerHTML, '<span class="badge info">New</span>');
  rerender(<k.Badge color="error" text="Old" />);
  assert.equal(container.innerHTML, '<span class="badge error">Old</span>');
});
test("Card", () => {
  const { container } = render(
    <k.Card title="Hi">
      <p>Text</p>
    </k.Card>,
  );
  assert.equal(container.innerHTML, "<section><h2>Hi</h2><p>Text</p></section>");
});
test("Button", async () => {
  const onClick = mock.fn();
  const { rerender } = render(
    <k.Button onClick={onClick} type="submit">
      Save
    </k.Button>,
  );
  const button = screen.getByRole<HTMLButtonElement>("button", { name: "Save" });
  assert.deepEqual([button.className, button.type], ["button", "submit"]);
  await userEvent.click(button);
  assert.equal(onClick.mock.callCount(), 1);
  rerender(<k.Button disabled>Save</k.Button>);
  assert.equal(button.disabled, true);
});
test("Layout", () => {
  const { container } = render(<k.Layout menu={<a href="/">Home</a>}>content</k.Layout>);
  assert.equal(
    container.innerHTML,
    '<div><nav><a href="/">Home</a></nav><main>content</main></div>',
  );
});
