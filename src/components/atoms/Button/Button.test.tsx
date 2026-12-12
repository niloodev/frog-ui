import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { Button } from "./Button";

describe("Button", () => {
  it("does not submit forms by default", () => {
    render(<Button>Save</Button>);

    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute(
      "type",
      "button",
    );
  });

  it("calls onClick, and not while disabled", async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole("button"));
    rerender(
      <Button onClick={onClick} disabled>
        Save
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders a link when it has an href", () => {
    render(<Button href="/docs">Docs</Button>);

    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute(
      "href",
      "/docs",
    );
  });

  it("keeps icons out of the accessible name", () => {
    render(<Button icon={<svg aria-label="disk" />}>Save</Button>);

    expect(screen.getByRole("button")).toHaveAccessibleName("Save");
  });

  it("forwards the ref and extra classes", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} className="mine">
        Save
      </Button>,
    );

    expect(ref.current).toHaveClass("frog-button", "mine");
  });
});
