import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Stepper } from "./Stepper";

const steps = [{ label: "Pond" }, { label: "Name" }, { label: "Jump" }];

describe("Stepper", () => {
  it("says what is done and where you are", () => {
    render(<Stepper steps={steps} current={1} />);
    const [pond, name, jump] = screen.getAllByRole("listitem");

    expect(pond).toHaveTextContent("Pond, done");
    expect(name).toHaveAttribute("aria-current", "step");
    expect(jump).not.toHaveAttribute("aria-current");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("goes back, never forward", async () => {
    const onStepSelect = vi.fn();
    render(<Stepper steps={steps} current={2} onStepSelect={onStepSelect} />);
    expect(screen.getAllByRole("button")).toHaveLength(2);

    await userEvent.click(screen.getByRole("button", { name: /^Pond/ }));

    expect(onStepSelect).toHaveBeenCalledWith(0);
  });

  it("points at the step that has to be fixed", () => {
    render(<Stepper steps={[{ label: "Pond", invalid: true }]} current={1} />);

    expect(screen.getByRole("listitem")).toHaveTextContent(
      "Pond, needs attention",
    );
  });
});
