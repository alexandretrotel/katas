import { fireEvent, render, renderHook, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import * as k from "#kata/04-modal.tsx";

test("useEscape", () => {
  const onClose = vi.fn();
  const { unmount } = renderHook(() => k.useEscape(onClose));
  fireEvent.keyDown(document.body, { key: "a" });
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.keyDown(document.body, { key: "Escape" });
  unmount();
  fireEvent.keyDown(document.body, { key: "Escape" });
  expect(onClose).toHaveBeenCalledTimes(1);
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
  expect(document.activeElement).toBe(screen.getByTestId("box"));
  rerender(<App open={false} />);
  expect(document.activeElement).toBe(screen.getByRole("button"));
});
test("Modal", () => {
  const onClose = vi.fn();
  const { container } = render(
    <main>
      <k.Modal title="Delete?" onClose={onClose}>
        <p>Sure?</p>
      </k.Modal>
    </main>,
  );
  const dialog = screen.getByRole("dialog", { name: "Delete?" });
  expect(container.innerHTML).toBe("<main></main>");
  expect(dialog.getAttribute("aria-modal")).toBe("true");
  expect(document.activeElement).toBe(dialog);
  expect(screen.getByText("Sure?")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  fireEvent.keyDown(document.body, { key: "Escape" });
  expect(onClose).toHaveBeenCalledTimes(2);
});
