import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { TerminalPrompt } from "./TerminalPrompt";

describe("TerminalPrompt", () => {
  it("sends commands on Enter and recalls them with the arrow keys", async () => {
    const onCommand = vi.fn();
    render(<TerminalPrompt onCommand={onCommand} />);
    const field = screen.getByRole("textbox", { name: "Command" });

    await userEvent.type(field, "  ls  {Enter}help{Enter}   {Enter}");
    expect(onCommand.mock.calls).toEqual([["ls"], ["help"]]);
    expect(field).toHaveValue("   ");

    await userEvent.clear(field);
    await userEvent.keyboard("{ArrowUp}");
    expect(field).toHaveValue("help");
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    expect(field).toHaveValue("ls");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(field).toHaveValue("");
  });

  it("keeps the line being typed while walking the history", async () => {
    render(<TerminalPrompt onCommand={() => undefined} />);
    const field = screen.getByRole("textbox");

    await userEvent.type(field, "ls{Enter}half typed");
    await userEvent.keyboard("{ArrowUp}");
    expect(field).toHaveValue("ls");
    await userEvent.keyboard("{ArrowDown}");
    expect(field).toHaveValue("half typed");
  });

  it("puts the caret at the end when it takes the focus", () => {
    render(
      <TerminalPrompt defaultValue="frog mount" onCommand={() => undefined} />,
    );
    const field = screen.getByRole<HTMLInputElement>("textbox");

    field.focus();
    expect(field.selectionStart).toBe(10);
    expect(field.selectionEnd).toBe(10);
  });

  it("never sends the form it sits in", async () => {
    const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
    render(
      <form onSubmit={(event) => onSubmit(event.nativeEvent as SubmitEvent)}>
        <TerminalPrompt onCommand={() => undefined} />
      </form>,
    );

    await userEvent.type(screen.getByRole("textbox"), "ls{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("does not send a word that is still being composed", () => {
    const onCommand = vi.fn();
    render(<TerminalPrompt onCommand={onCommand} defaultValue="ni" />);

    fireEvent.keyDown(screen.getByRole("textbox"), {
      key: "Enter",
      isComposing: true,
    });
    expect(onCommand).not.toHaveBeenCalled();
  });

  it("works with a value the parent owns, and runs its own handlers first", async () => {
    const onKeyDown = vi.fn((event: React.KeyboardEvent) => {
      if (event.key === "Enter") event.preventDefault();
    });
    const onCommand = vi.fn();
    function Owner() {
      const [text, setText] = useState("");
      return (
        <>
          <TerminalPrompt
            label="Shell"
            prompt=">"
            value={text}
            onValueChange={setText}
            onCommand={onCommand}
            onKeyDown={onKeyDown}
          />
          <output>{text}</output>
        </>
      );
    }
    render(<Owner />);

    await userEvent.type(screen.getByRole("textbox", { name: "Shell" }), "pwd");
    expect(screen.getByRole("status")).toHaveTextContent("pwd");
    await userEvent.keyboard("{Enter}");
    expect(onKeyDown).toHaveBeenCalled();
    expect(onCommand).not.toHaveBeenCalled();
  });

  it("forwards the ref to the field", () => {
    const ref = createRef<HTMLInputElement>();
    render(<TerminalPrompt ref={ref} onCommand={() => undefined} />);

    expect(ref.current).toBe(screen.getByRole("textbox"));
  });

  it("fades the side where the text goes on, and follows a value set from outside", () => {
    const sizes = (scroll: number, width: number) => {
      Object.defineProperty(HTMLElement.prototype, "scrollWidth", {
        configurable: true,
        get: () => width,
      });
      Object.defineProperty(HTMLElement.prototype, "clientWidth", {
        configurable: true,
        get: () => 100,
      });
      Object.defineProperty(HTMLElement.prototype, "scrollLeft", {
        configurable: true,
        get: () => scroll,
        set: () => undefined,
      });
    };
    sizes(0, 300);
    const { container, rerender } = render(
      <TerminalPrompt value="a long command" onCommand={() => undefined} />,
    );
    const line = container.querySelector(".frog-terminal-prompt")!;
    expect(line).toHaveAttribute("data-cut", "end");

    sizes(100, 300);
    rerender(
      <TerminalPrompt value="a longer command" onCommand={() => undefined} />,
    );
    expect(line).toHaveAttribute("data-cut", "both");

    sizes(200, 300);
    rerender(
      <TerminalPrompt
        value="the longest command"
        onCommand={() => undefined}
      />,
    );
    expect(line).toHaveAttribute("data-cut", "start");

    sizes(0, 100);
    rerender(<TerminalPrompt value="ls" onCommand={() => undefined} />);
    expect(line).not.toHaveAttribute("data-cut");
    for (const name of ["scrollWidth", "clientWidth", "scrollLeft"])
      Reflect.deleteProperty(HTMLElement.prototype, name);
  });

  it("goes back to the start when its form is reset", async () => {
    render(
      <form>
        <TerminalPrompt defaultValue="pwd" onCommand={() => undefined} />
        <button type="reset">Reset</button>
      </form>,
    );
    const field = screen.getByRole("textbox");
    await userEvent.clear(field);
    await userEvent.type(field, "half");

    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(field).toHaveValue("pwd");
  });

  it("keeps the last 200 commands for the arrow keys", () => {
    render(<TerminalPrompt onCommand={() => undefined} />);
    const field = screen.getByRole("textbox");

    for (let number = 1; number <= 201; number += 1) {
      fireEvent.change(field, { target: { value: `cd ${number}` } });
      fireEvent.keyDown(field, { key: "Enter" });
    }
    fireEvent.keyDown(field, { key: "ArrowUp" });
    expect(field).toHaveValue("cd 201");
    for (let step = 0; step < 250; step += 1)
      fireEvent.keyDown(field, { key: "ArrowUp" });
    expect(field).toHaveValue("cd 2");
  });
});
