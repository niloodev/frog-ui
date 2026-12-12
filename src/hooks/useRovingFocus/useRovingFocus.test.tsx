import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { useRovingFocus } from "./useRovingFocus";

function Row() {
  const onKeyDown = useRovingFocus("button");
  return (
    <div onKeyDown={onKeyDown}>
      <button>One</button>
      <button>Two</button>
    </div>
  );
}

it("leaves the shortcuts of the browser alone", () => {
  render(<Row />);
  const one = screen.getByRole("button", { name: "One" });
  one.focus();

  fireEvent.keyDown(one, { key: "ArrowRight", altKey: true });
  expect(one).toHaveFocus();

  fireEvent.keyDown(one, { key: "ArrowRight" });
  expect(screen.getByRole("button", { name: "Two" })).toHaveFocus();
});
