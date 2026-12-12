import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Slider } from "./Slider";

describe("Slider", () => {
  it("keeps its value and reads it with the unit", () => {
    const onValueChange = vi.fn();
    render(
      <Slider
        label="Volume"
        defaultValue={40}
        showValue={(value) => `${value}%`}
        onValueChange={onValueChange}
      />,
    );
    const slider = screen.getByRole("slider", { name: "Volume" });
    expect(slider).toHaveAttribute("aria-valuetext", "40%");

    fireEvent.change(slider, { target: { value: "75" } });

    expect(slider).toHaveValue("75");
    expect(screen.getByText("75%")).toBeInTheDocument();
    expect(onValueChange).toHaveBeenCalledWith(75);
  });

  it("starts at the minimum", () => {
    render(<Slider label="Speed" min={10} max={20} />);

    expect(screen.getByRole("slider")).toHaveValue("10");
  });

  it("keeps the lit track when it gets a style", () => {
    render(<Slider aria-label="Volume" value={50} style={{ width: 200 }} />);
    const slider = screen.getByRole("slider");

    expect(slider).toHaveStyle({ width: "200px" });
    expect(slider.style.getPropertyValue("--frog-slider")).toBe("0.5");
  });
});
