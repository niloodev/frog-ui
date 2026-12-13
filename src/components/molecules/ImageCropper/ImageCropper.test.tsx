import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ImageCropper } from "./ImageCropper";
import {
  cutSize,
  hold,
  placeBehind,
  turnOnce,
  WHOLE,
} from "./ImageCropper.utils";

const photo = new File(["pixels"], "pond.photo.png", { type: "image/png" });
const pen = {
  translate: vi.fn(),
  scale: vi.fn(),
  rotate: vi.fn(),
  drawImage: vi.fn(),
};

beforeEach(() => {
  URL.createObjectURL = vi.fn(() => `blob:${Math.random()}`);
  URL.revokeObjectURL = vi.fn();
  vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get").mockReturnValue(
    800,
  );
  vi.spyOn(HTMLImageElement.prototype, "naturalHeight", "get").mockReturnValue(
    400,
  );
  HTMLCanvasElement.prototype.getContext = vi.fn(() => pen) as never;
  HTMLCanvasElement.prototype.toBlob = vi.fn((done, type) =>
    done(new Blob(["cut"], { type })),
  );
});
afterEach(() => void vi.restoreAllMocks());

const input = () =>
  screen.getByLabelText<HTMLInputElement>("Cover", { selector: "input" });
const pick = (file: File) => {
  input().files = [file] as unknown as FileList;
  fireEvent.change(input());
};
const choose = () => {
  pick(photo);
  fireEvent.load(document.querySelector("img")!);
};
const press = (name: string) =>
  userEvent.click(screen.getByRole("button", { name }));

describe("ImageCropper", () => {
  it("cuts what was chosen, and gives a file", async () => {
    const onFileChange = vi.fn();
    render(<ImageCropper label="Cover" onFileChange={onFileChange} />);

    choose();
    expect(screen.getByRole("application")).toHaveFocus();
    expect(onFileChange).not.toHaveBeenCalled();
    expect(input().files).toHaveLength(0);
    await press("Use it");

    await screen.findByText(/400 x 400/);
    const [file] = onFileChange.mock.calls[0] as [File];
    expect([file.name, file.type]).toEqual(["pond.photo.png", "image/png"]);
    expect(input().files![0]).toBe(file);
    expect(screen.getByRole("button", { name: "Adjust" })).toHaveFocus();
  });

  it("gives up without touching what was there", async () => {
    const onFileChange = vi.fn();
    render(<ImageCropper label="Cover" onFileChange={onFileChange} />);
    choose();
    await press("Use it");
    await screen.findByText(/400 x 400/);

    await press("Adjust");
    fireEvent.load(document.querySelector("img")!);
    await userEvent.keyboard("{Escape}");

    expect(screen.getByText(/400 x 400/)).toBeVisible();
    expect(onFileChange).toHaveBeenCalledOnce();
    expect(input().files).toHaveLength(1);
  });

  it("takes the picture out, also the one it started with", async () => {
    const onFileChange = vi.fn();
    render(
      <ImageCropper
        label="Cover"
        src="/pond.png"
        onFileChange={onFileChange}
      />,
    );
    expect(screen.getByRole("img", { name: "Chosen picture" })).toBeVisible();

    await press("Remove");

    expect(onFileChange).toHaveBeenCalledWith(null);
    expect(screen.queryByRole("img")).toBeNull();
    expect(input()).toHaveFocus();
  });

  it("refuses what is not a picture, is too large or does not open", () => {
    render(
      <ImageCropper label="Cover" accept=".png,image/png" maxSize={1000} />,
    );
    pick(new File(["a"], "a.txt", { type: "text/plain" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Choose an image file");

    pick(new File(["a".repeat(2000)], "a.png", { type: "image/png" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Choose one up to");

    pick(photo);
    fireEvent.error(document.querySelector("img")!);
    expect(screen.getByRole("alert")).toHaveTextContent("does not open");
    expect(screen.queryByRole("application")).toBeNull();
  });

  it("says when the browser cannot cut", async () => {
    HTMLCanvasElement.prototype.toBlob = vi.fn((done) => done(null));
    render(<ImageCropper label="Cover" />);

    choose();
    await press("Use it");

    expect(await screen.findByRole("alert")).toHaveTextContent("does not open");
    expect(input()).toHaveFocus();
  });

  it("drops a cut that finishes after the person gave up", async () => {
    let finish: BlobCallback = () => undefined;
    HTMLCanvasElement.prototype.toBlob = vi.fn((done) => {
      finish = done;
    });
    const onFileChange = vi.fn();
    render(<ImageCropper label="Cover" onFileChange={onFileChange} />);
    choose();

    await press("Use it");
    await userEvent.keyboard("{Escape}");
    finish(new Blob(["cut"], { type: "image/png" }));
    await Promise.resolve();

    expect(onFileChange).not.toHaveBeenCalled();
    expect(input().files).toHaveLength(0);
  });

  it("moves, zooms and turns with the keyboard", async () => {
    render(<ImageCropper label="Cover" />);
    choose();
    const zoom = screen.getByRole("slider", { name: "Zoom" });
    const sheet = () => document.querySelector("img")!.parentElement!.style;
    const across = () => parseFloat(sheet().translate);
    const before = across();

    await userEvent.keyboard("{ArrowRight}");
    expect(across()).toBeLessThan(before);
    await userEvent.keyboard("+");
    expect(zoom).toHaveValue("1.15");
    await userEvent.keyboard("r");
    expect(document.querySelector("img")!.style.rotate).toBe("90deg");
  });

  it("zooms with the wheel, and with two fingers", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 100, 100),
    );
    vi.spyOn(HTMLElement.prototype, "setPointerCapture").mockImplementation(
      () => undefined,
    );
    render(<ImageCropper label="Cover" />);
    choose();
    const stage = screen.getByRole("application");
    const zoom = () =>
      Number(
        screen.getByRole<HTMLInputElement>("slider", { name: "Zoom" }).value,
      );

    fireEvent.wheel(stage, { deltaY: -20, ctrlKey: true });
    expect(zoom()).toBeGreaterThan(1);

    const before = zoom();
    fireEvent.pointerDown(stage, { pointerId: 1, clientX: 0, clientY: 0 });
    fireEvent.pointerDown(stage, { pointerId: 2, clientX: 40, clientY: 0 });
    fireEvent.pointerMove(stage, { pointerId: 2, clientX: 80, clientY: 0 });
    expect(zoom()).toBeCloseTo(before * 2);
  });

  it("is emptied by the form, and lets go of the pictures", async () => {
    const { container } = render(
      <form>
        <ImageCropper label="Cover" />
      </form>,
    );
    choose();
    await press("Use it");
    await screen.findByText(/400 x 400/);

    fireEvent.reset(container.querySelector("form")!);

    await waitFor(() => expect(screen.queryByRole("img")).toBeNull());
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(2);
  });
});

describe("the cut", () => {
  const wide = { width: 800, height: 400 };

  it("is as big as fits, and never leaves the picture", () => {
    expect(cutSize(wide, 1, WHOLE)).toEqual({ width: 400, height: 400 });
    expect(cutSize(wide, 1, { ...WHOLE, zoom: 2 }).width).toBe(200);

    const held = hold(wide, 1, { x: 2, y: -1, zoom: 9, turn: 0 }, 4);
    expect(held).toEqual({ x: 0.9375, y: 0.125, zoom: 4, turn: 0 });
  });

  it("keeps the same spot after four turns", () => {
    const crop = { x: 0.3, y: 0.8, zoom: 2, turn: 0 };
    const round = [1, 2, 3, 4].reduce(turnOnce, crop);

    expect(round.turn).toBe(0);
    expect(round.x).toBeCloseTo(0.3);
    expect(round.y).toBeCloseTo(0.8);
  });

  it("places the picture so its middle is in the window", () => {
    const { sheet } = placeBehind(wide, 1, WHOLE);

    expect(sheet).toEqual({
      width: "200%",
      height: "100%",
      translate: "-25% 0%",
    });
  });
});
