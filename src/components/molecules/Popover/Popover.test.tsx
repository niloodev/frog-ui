import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Button, Input } from "@/components/atoms";

import { Popover } from "./Popover";

describe("Popover", () => {
  it("takes the focus in and gives it back", async () => {
    render(
      <Popover trigger={<Button>Rename</Button>} title="New name">
        {(close) => (
          <>
            <Input label="Name" />
            <Button onClick={close}>Done</Button>
          </>
        )}
      </Popover>,
    );
    const trigger = screen.getByRole("button", { name: "Rename" });

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("dialog", { name: "New name" })).toBeVisible();
    expect(screen.getByLabelText("Name")).toHaveFocus();

    await userEvent.keyboard("{Escape}");
    expect(screen.queryByLabelText("Name")).toBeNull();
    expect(trigger).toHaveFocus();

    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("closes with a press outside and from its own trigger", async () => {
    render(
      <>
        <Popover trigger={<Button>Info</Button>} aria-label="Info">
          Text
        </Popover>
        <p>Outside</p>
      </>,
    );
    const trigger = screen.getByRole("button", { name: "Info" });

    await userEvent.click(trigger);
    await userEvent.click(trigger);
    expect(screen.queryByText("Text")).toBeNull();

    await userEvent.click(trigger);
    await userEvent.click(screen.getByText("Outside"));
    expect(screen.queryByText("Text")).toBeNull();
  });
});
