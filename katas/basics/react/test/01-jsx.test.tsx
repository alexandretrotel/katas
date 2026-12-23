import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import * as k from "#kata/01-jsx.tsx";

test("Greeting", () => {
  render(<k.Greeting name="Ann" />);
  expect(screen.getByRole("heading").textContent).toBe("Hello, Ann!");
});
test("Avatar", () => {
  render(<k.Avatar user={{ name: "Ann", photo: "/ann.png" }} />);
  const image = screen.getByAltText("Ann");
  expect(image.getAttribute("src")).toBe("/ann.png");
  expect(image.className).toBe("avatar");
});
test("Status", () => {
  const { rerender, container } = render(<k.Status online />);
  expect(container.innerHTML).toBe("<span>Online</span>");
  rerender(<k.Status online={false} />);
  expect(container.innerHTML).toBe("<span>Offline</span>");
});
test("Inbox", () => {
  const { rerender, container } = render(<k.Inbox count={3} />);
  expect(container.textContent).toBe("3 messages");
  rerender(<k.Inbox count={0} />);
  expect(container.innerHTML).toBe("");
});
test("UserList", () => {
  const error = vi.spyOn(console, "error");
  render(
    <k.UserList
      users={[
        { id: 1, name: "Ann" },
        { id: 2, name: "Bob" },
      ]}
    />,
  );
  expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Ann", "Bob"]);
  expect(error, "is the key missing?").not.toHaveBeenCalled();
});
