import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { fireEvent, render, renderHook, screen } from "@testing-library/react";

import * as k from "#kata/04-modal.tsx";

test("useEscape", () => {
  const onClose = mock.fn();
  const { unmount } = renderHook(() => k.useEscape(onClose));
  fireEvent.keyDown(document.body, { key: "a" });
  assert.equal(onClose.mock.callCount(), 0);
  fireEvent.keyDown(document.body, { key: "Escape" });
  unmount();
  fireEvent.keyDown(document.body, { key: "Escape" });
  assert.equal(onClose.mock.callCount(), 1);
});
test("useFocusOnOpen", () => {
  const Box = () => <div ref={k.useFocusOnOpen()} tabIndex={-1} data-testid="box" />;
  const App = ({ open }: { open: boolean }) => (
    <>
      <button>Open</button>
      {open && <Box />}
    </>
  );
  const { rerender } = render(<App open={false} />);
  screen.getByRole("button").focus();
  rerender(<App open />);
  assert.ok(document.activeElement === screen.getByTestId("box"), "the box has no focus");
  rerender(<App open={false} />);
  assert.ok(document.activeElement === screen.getByRole("button"), "the button has no focus");
});
test("Modal", () => {
  const onClose = mock.fn();
  const { container } = render(
    <main>
      <k.Modal title="Delete?" onClose={onClose}>
        <p>Sure?</p>
      </k.Modal>
    </main>,
  );
  const dialog = screen.getByRole("dialog", { name: "Delete?" });
  assert.equal(container.innerHTML, "<main></main>");
  assert.equal(dialog.getAttribute("aria-modal"), "true");
  assert.ok(document.activeElement === dialog, "the dialog has no focus");
  assert.ok(screen.getByText("Sure?"));
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  fireEvent.keyDown(document.body, { key: "Escape" });
  assert.equal(onClose.mock.callCount(), 2);
});
