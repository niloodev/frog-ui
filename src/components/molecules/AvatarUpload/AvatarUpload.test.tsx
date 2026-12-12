import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AvatarUpload } from "./AvatarUpload";

beforeEach(() => {
  URL.createObjectURL = vi.fn(() => "blob:frog");
  URL.revokeObjectURL = vi.fn();
});

const picture = (type = "image/png") =>
  new File([new Uint8Array(8)], "frog.png", { type });

const held = () =>
  [
    ...(screen.getByLabelText<HTMLInputElement>(/^Profile picture/).files ??
      []),
  ].map(({ name }) => name);

const choose = (...files: File[]) => {
  const input = screen.getByLabelText<HTMLInputElement>(/^Profile picture/);
  input.files = files as unknown as FileList;
  fireEvent.change(input);
};

describe("AvatarUpload", () => {
  it("shows the new picture, lets it go and cleans up", async () => {
    const onFileChange = vi.fn();
    const { container } = render(
      <AvatarUpload
        label="Profile picture"
        person="Ines Prado"
        onFileChange={onFileChange}
      />,
    );

    choose(picture());
    expect(container.querySelector("img")).toHaveAttribute("src", "blob:frog");
    expect(onFileChange.mock.lastCall![0]).toHaveProperty("name", "frog.png");

    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(container.querySelector("img")).toBeNull();
    expect(onFileChange).toHaveBeenLastCalledWith(null);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:frog");
  });

  it("refuses what is not an image or is too big", () => {
    const onFileChange = vi.fn();
    render(
      <AvatarUpload
        label="Profile picture"
        person="Ines Prado"
        maxSize={4}
        hint="Up to 4 B"
        onFileChange={onFileChange}
      />,
    );

    choose(picture("text/plain"));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /^Choose an image file\s*Up to 4 B$/,
    );

    choose(picture());
    expect(screen.getByRole("alert")).toHaveTextContent("Choose one up to 4 B");
    expect(onFileChange).not.toHaveBeenCalled();
  });

  it("keeps sending the picture on screen after refusing another", () => {
    render(<AvatarUpload label="Profile picture" person="Ines Prado" />);

    choose(picture());
    choose(new File(["x"], "notes.txt", { type: "text/plain" }));

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(held()).toEqual(["frog.png"]);
  });

  it("tells when the form lets the picture go", () => {
    const onFileChange = vi.fn();
    const { container } = render(
      <form>
        <AvatarUpload
          label="Profile picture"
          person="Ines Prado"
          onFileChange={onFileChange}
        />
      </form>,
    );

    choose(picture());
    act(() => container.querySelector("form")!.reset());

    expect(onFileChange).toHaveBeenLastCalledWith(null);
    expect(container.querySelector("img")).toBeNull();
  });
});
