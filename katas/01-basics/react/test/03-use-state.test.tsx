import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import * as k from "#kata/03-use-state.tsx";

test("Counter", async () => {
  render(<k.Counter />);
  const button = screen.getByRole("button");
  expect(button.textContent).toBe("0");
  await userEvent.click(button);
  await userEvent.click(button);
  expect(button.textContent).toBe("2");
});
test("PlusThree", async () => {
  render(<k.PlusThree />);
  await userEvent.click(screen.getByRole("button"));
  expect(screen.getByRole("button").textContent).toBe("3");
});
test("Details", async () => {
  render(
    <k.Details>
      <p>secret</p>
    </k.Details>,
  );
  expect(screen.queryByText("secret")).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "Show" }));
  expect(screen.queryByText("secret")).not.toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "Hide" }));
  expect(screen.queryByText("secret")).toBeNull();
});
test("LimitedInput", async () => {
  const { container } = render(<k.LimitedInput max={10} />);
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "hi");
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("hi");
  expect(container.querySelector("p")?.textContent).toBe("2/10");
});
