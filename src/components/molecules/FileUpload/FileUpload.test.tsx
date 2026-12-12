import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { FileUpload } from "./FileUpload";
import { isAccepted, writeSize } from "./FileUpload.utils";

const file = (name: string, size = 10, type = "") =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

const held = () =>
  [...(screen.getByLabelText<HTMLInputElement>("Saves").files ?? [])].map(
    ({ name }) => name,
  );

const choose = (...files: File[]) => {
  const input = screen.getByLabelText<HTMLInputElement>("Saves");
  input.files = files as unknown as FileList;
  fireEvent.change(input);
};

describe("FileUpload", () => {
  it("gathers files and takes them out", async () => {
    const onValueChange = vi.fn();
    render(<FileUpload label="Saves" multiple onValueChange={onValueChange} />);

    choose(file("one.sav"));
    choose(file("one.sav"), file("two.sav", 2048));
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("2 KB")).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", { name: "Remove one.sav" }),
    );
    expect(onValueChange.mock.lastCall![0]).toHaveLength(1);
    expect(screen.getByLabelText("Saves")).toHaveFocus();
  });

  it("refuses what does not fit and says why", () => {
    const onReject = vi.fn();
    render(
      <FileUpload
        label="Saves"
        accept=".sav"
        hint="One save at a time"
        maxSize={1024}
        onReject={onReject}
      />,
    );

    choose(file("virus.exe"));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /virus\.exe was left out: wrong type/,
    );

    expect(screen.getByText("One save at a time")).toBeInTheDocument();

    choose(file("big.sav", 4096));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "big.sav was left out: larger than 1 KB",
    );
    expect(onReject).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    expect(held()).toEqual([]);
  });

  it("never sends what it refused, nor loses what it kept", () => {
    render(<FileUpload label="Saves" accept=".sav" />);

    choose(file("good.sav"));
    choose(file("virus.exe"));
    expect(screen.getByRole("listitem")).toHaveTextContent("good.sav");
    expect(held()).toEqual(["good.sav"]);

    choose();
    expect(held()).toEqual(["good.sav"]);
  });

  it("holds what the parent decided", () => {
    const mine = [file("mine.sav")];
    render(<FileUpload label="Saves" multiple value={mine} />);

    choose(file("other.sav"));

    expect(held()).toEqual(["mine.sav"]);
  });

  it("calls the drag handlers and writes each status once", () => {
    const onDrop = vi.fn();
    const renderStatus = vi.fn(() => "Sending");
    render(
      <FileUpload
        label="Saves"
        value={[file("mine.sav")]}
        onDrop={onDrop}
        renderStatus={renderStatus}
      />,
    );
    renderStatus.mockClear();

    fireEvent.dragEnter(screen.getByLabelText("Saves"));
    expect(renderStatus).toHaveBeenCalledOnce();
    fireEvent.drop(screen.getByLabelText("Saves"));
    expect(onDrop).toHaveBeenCalledOnce();
  });
});

describe("rules", () => {
  it.each([
    [".sav,.ZIP", "a.zip", "", true],
    ["image/*", "a.png", "image/png", true],
    ["image/*", "a.txt", "text/plain", false],
    ["", "anything", "", true],
  ])("accept %j with %s is %s", (accept, name, type, expected) => {
    expect(isAccepted(file(name, 1, type), accept)).toBe(expected);
  });

  it.each([
    [0, "0 B"],
    [1536, "1.5 KB"],
    [2_400_000, "2.3 MB"],
  ])("writes %i bytes as %s", (bytes, expected) => {
    expect(writeSize(bytes)).toBe(expected);
  });
});
