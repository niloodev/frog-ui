import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "@/components/atoms";

import { Dialog } from "./Dialog";
import { firstFocus } from "./subcomponents/Modal/Modal.utils";

describe("Dialog", () => {
  it("opens from its trigger, keeps its handler and closes from the footer", async () => {
    const onClick = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <Dialog
        trigger={<Button onClick={onClick}>Rename</Button>}
        title="Rename save"
        description="Only you see it."
        onOpenChange={onOpenChange}
        footer={(close) => <Button onClick={close}>Done</Button>}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Rename" }));
    const dialog = screen.getByRole("dialog", { name: "Rename save" });
    expect(dialog).toHaveAccessibleDescription("Only you see it.");
    expect(onClick).toHaveBeenCalledOnce();

    await userEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it("closes with Escape and with a press outside, not with a drag that ends there", async () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog open title="Rename" onOpenChange={onOpenChange}>
        Body
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog");

    fireEvent.pointerDown(screen.getByText("Body"));
    fireEvent.click(dialog);
    expect(onOpenChange).not.toHaveBeenCalled();

    fireEvent.pointerDown(dialog);
    fireEvent.click(dialog);
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(onOpenChange).toHaveBeenCalledTimes(2);
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it("stays when it cannot be dismissed", () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog
        open
        dismissible={false}
        title="Wait"
        onOpenChange={onOpenChange}
      />,
    );
    const dialog = screen.getByRole("dialog");
    const cancel = new Event("cancel", { cancelable: true });

    fireEvent(dialog, cancel);
    fireEvent.pointerDown(dialog);
    fireEvent.click(dialog);

    expect(cancel.defaultPrevented).toBe(true);
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });

  it("holds the page still only while it is open", async () => {
    const { rerender } = render(<Dialog open title="Wait" />);
    expect(document.documentElement.style.overflow).toBe("hidden");

    rerender(<Dialog open={false} title="Wait" />);
    await act(() => Promise.resolve());

    expect(document.documentElement.style.overflow).toBe("");
  });

  it("follows a form that closes it by itself", () => {
    const onOpenChange = vi.fn();
    render(<Dialog defaultOpen title="Wait" onOpenChange={onOpenChange} />);

    act(() => screen.getByRole<HTMLDialogElement>("dialog").close());

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("keeps its words while it leaves", () => {
    Element.prototype.getAnimations = function () {
      const animation = {
        finished: new Promise(() => {}),
        timeline: document.timeline,
        effect: { target: this },
      };
      return [animation as unknown as Animation];
    };
    const { rerender } = render(<Dialog open title="Delete Slot 1?" />);

    rerender(<Dialog open={false} title="Delete nothing?" />);

    expect(screen.getByText("Delete Slot 1?")).toBeInTheDocument();
    Element.prototype.getAnimations = () => [];
  });

  it("does not wait for what moves inside it", async () => {
    Element.prototype.getAnimations = () => [
      {
        finished: new Promise(() => {}),
        timeline: document.timeline,
        effect: { target: document.createElement("div") },
      } as unknown as Animation,
    ];
    const { rerender } = render(<Dialog open title="Saving" />);

    rerender(<Dialog open={false} title="Saving" />);
    await act(() => Promise.resolve());

    expect(screen.queryByRole("dialog")).toBeNull();
    Element.prototype.getAnimations = () => [];
  });

  it("comes back when its owner does not let it close", () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog open title="Unsaved" onOpenChange={onOpenChange}>
        <input aria-label="Name" defaultValue="Slot" />
      </Dialog>,
    );
    const field = screen.getByRole("textbox");

    act(() => screen.getByRole<HTMLDialogElement>("dialog").close());

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("dialog")).toBeVisible();
    expect(screen.getByRole("textbox")).toBe(field);
  });

  it("closes before it is taken away, and runs the handlers it was given", () => {
    const close = vi.spyOn(HTMLDialogElement.prototype, "close");
    const onClick = vi.fn();
    const { unmount } = render(<Dialog open title="Edit" onClick={onClick} />);
    fireEvent.click(screen.getByRole("dialog"));
    expect(onClick).toHaveBeenCalledOnce();

    unmount();

    expect(close).toHaveBeenCalledOnce();
    expect(document.documentElement.style.overflow).toBe("");
    close.mockRestore();
  });

  it("stays shut when the click on its trigger was called off", async () => {
    render(
      <Dialog
        trigger={
          <Button onClick={(event) => event.preventDefault()}>Delete</Button>
        }
        title="Delete"
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Delete" }));

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("gives the focus back to what opened it, also when it leaves the page open", () => {
    function Page({ isShown }: { isShown: boolean }) {
      return (
        <>
          <button>Edit</button>
          {isShown && (
            <Dialog title="Edit the tape" defaultOpen>
              <input aria-label="Title" />
            </Dialog>
          )}
        </>
      );
    }
    const { rerender } = render(<Page isShown={false} />);
    const edit = screen.getByRole("button", { name: "Edit" });
    edit.focus();

    rerender(<Page isShown />);
    screen.getByRole("textbox", { name: "Title" }).focus();
    rerender(<Page isShown={false} />);

    expect(edit).toHaveFocus();
  });

  it("starts at the first control, not at the body that scrolls", () => {
    const dialog = document.createElement("div");
    dialog.innerHTML =
      '<div class="frog-modal__body" tabindex="0"><input aria-label="Name"></div><button>Close</button>';
    document.body.append(dialog);
    dialog.querySelector<HTMLElement>(".frog-modal__body")!.focus();

    expect(firstFocus(dialog)).toBe(dialog.querySelector("input"));

    dialog.innerHTML =
      '<div class="frog-modal__body" tabindex="0"><button tabindex="-1">Tab one</button><input type="hidden"><input type="radio" name="theme" value="light"><input type="radio" name="theme" value="dark" checked></div>';
    dialog.querySelector<HTMLElement>(".frog-modal__body")!.focus();
    expect(firstFocus(dialog)).toBe(dialog.querySelector('[value="dark"]'));
    dialog.remove();
  });
});
