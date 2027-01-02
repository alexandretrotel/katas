import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { render, screen } from "@testing-library/react";

import * as k from "#kata/01-jsx.tsx";

test("Greeting", () => {
  render(<k.Greeting name="Ann" />);
  assert.equal(screen.getByRole("heading").textContent, "Hello, Ann!");
});
test("Avatar", () => {
  render(<k.Avatar user={{ name: "Ann", photo: "/ann.png" }} />);
  const image = screen.getByAltText("Ann");
  assert.equal(image.getAttribute("src"), "/ann.png");
  assert.equal(image.className, "avatar");
});
test("Status", () => {
  const { rerender, container } = render(<k.Status online />);
  assert.equal(container.innerHTML, "<span>Online</span>");
  rerender(<k.Status online={false} />);
  assert.equal(container.innerHTML, "<span>Offline</span>");
});
test("Inbox", () => {
  const { rerender, container } = render(<k.Inbox count={3} />);
  assert.equal(container.textContent, "3 messages");
  rerender(<k.Inbox count={0} />);
  assert.equal(container.innerHTML, "");
});
test("UserList", () => {
  const error = mock.method(console, "error");
  render(
    <k.UserList
      users={[
        { id: 1, name: "Ann" },
        { id: 2, name: "Bob" },
      ]}
    />,
  );
  assert.deepEqual(
    screen.getAllByRole("listitem").map((li) => li.textContent),
    ["Ann", "Bob"],
  );
  assert.equal(error.mock.callCount(), 0, "is the key missing?");
});
