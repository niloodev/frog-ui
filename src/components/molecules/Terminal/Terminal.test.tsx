import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Terminal } from "./Terminal";

const lines = [
  { id: 1, kind: "command", content: "whoami" },
  { id: 2, content: "frog" },
] as const;

describe("Terminal", () => {
  it("only reads out the session by default", () => {
    render(<Terminal lines={lines} label="Session" />);

    expect(screen.getByRole("log", { name: "Session" })).toHaveTextContent(
      "whoami",
    );
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("sends commands and recalls them with the arrow keys", async () => {
    const onCommand = vi.fn();
    render(<Terminal lines={lines} label="Session" onCommand={onCommand} />);
    const input = screen.getByRole("textbox", { name: "Session command" });

    await userEvent.type(input, " help {Enter}ls{Enter}{Enter}");
    expect(onCommand.mock.calls).toEqual([["help"], ["ls"]]);

    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    expect(input).toHaveValue("help");

    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(input).toHaveValue("");
  });

  it("names its field in other languages", () => {
    render(
      <Terminal
        lines={lines}
        label="Sessão"
        commandLabel="Comando da sessão"
        onCommand={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("textbox", { name: "Comando da sessão" }),
    ).toBeVisible();
  });

  it("does not send a word that is still being composed", () => {
    const onCommand = vi.fn();
    render(<Terminal lines={lines} onCommand={onCommand} />);
    const field = screen.getByRole("textbox");
    fireEvent.change(field, { target: { value: "かえる" } });

    fireEvent.keyDown(field, { key: "Enter", isComposing: true });
    expect(onCommand).not.toHaveBeenCalled();

    fireEvent.keyDown(field, { key: "Enter" });
    expect(onCommand).toHaveBeenCalledWith("かえる");
  });

  it("leaves the focus on a button inside a line", async () => {
    render(
      <Terminal
        lines={[{ id: 1, content: <button type="button">Retry</button> }]}
        onCommand={() => undefined}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Retry" }));

    expect(screen.getByRole("button", { name: "Retry" })).toHaveFocus();
  });

  it("keeps to the height it is given, along with its own style", () => {
    const { container } = render(
      <Terminal
        maxHeight="12rem"
        style={{ width: 300 }}
        lines={[{ id: 1, content: "ready" }]}
      />,
    );
    const box = container.querySelector<HTMLElement>(".frog-terminal")!;

    expect(box.style.maxHeight).toBe("12rem");
    expect(box.style.width).toBe("300px");
  });
});
