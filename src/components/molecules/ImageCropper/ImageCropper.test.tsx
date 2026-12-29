import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ImageCropper } from "./ImageCropper";
import type { ImageCropperControl } from "./ImageCropper.types";
import {
  cutSize,
  hold,
  nameOf,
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

  it("cuts again a picture that came ready", async () => {
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response("png", { headers: { "Content-Type": "image/png" } }),
      );
    const onFileChange = vi.fn();
    render(
      <ImageCropper
        label="Cover"
        src="data:image/png;base64,cG5n"
        onFileChange={onFileChange}
      />,
    );

    await press("Adjust");
    expect(fetch).toHaveBeenCalledWith(
      "data:image/png;base64,cG5n",
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(await screen.findByRole("application")).toHaveFocus();
    fireEvent.load(document.querySelector("img")!);
    await press("Use it");

    await screen.findByText(/400 x 400/);
    const [file] = onFileChange.mock.calls[0] as [File];
    expect([file.name, file.type]).toEqual(["picture.png", "image/png"]);
  });

  it("says when a ready picture cannot be cut again", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("CORS"));
    render(<ImageCropper label="Cover" src="https://elsewhere.test/a.png" />);

    await press("Adjust");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "cannot be cut again",
    );
    expect(screen.getByRole("img", { name: "Chosen picture" })).toBeVisible();
    expect(screen.queryByRole("application")).toBeNull();
  });

  it("refuses a ready picture that is missing, not a picture or too large", async () => {
    const fetch = vi.spyOn(globalThis, "fetch");
    const { rerender } = render(
      <ImageCropper label="Cover" src="/a.png" maxSize={10} />,
    );
    const answers = [
      new Response("gone", { status: 404 }),
      new Response("<p>", { headers: { "Content-Type": "text/html" } }),
      new Response("a".repeat(20), {
        headers: { "Content-Type": "image/png" },
      }),
    ];
    for (const answer of answers) {
      fetch.mockResolvedValueOnce(answer);
      await press("Adjust");
      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Press Change",
      );
      expect(screen.queryByRole("application")).toBeNull();
    }

    rerender(<ImageCropper label="Cover" src="/b.png" maxSize={10} />);
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("lets go of a ready picture still on its way when another is chosen or it is removed", async () => {
    let arrive: (answer: Response) => void = () => undefined;
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(
      (_, init) =>
        new Promise((resolve, reject) => {
          arrive = resolve;
          init?.signal?.addEventListener("abort", () =>
            reject(new DOMException("Aborted", "AbortError")),
          );
        }),
    );
    render(<ImageCropper label="Cover" src="/slow.png" />);

    await press("Adjust");
    const { signal } = fetch.mock.calls[0]![1]!;
    pick(photo);
    expect(signal!.aborted).toBe(true);
    arrive(new Response("png", { headers: { "Content-Type": "image/png" } }));
    await Promise.resolve();
    expect(document.querySelector("img")!.getAttribute("src")).not.toBe(
      "/slow.png",
    );
    expect(screen.queryByRole("alert")).toBeNull();
    cleanup();
    fetch.mockClear();
    render(<ImageCropper label="Cover" src="/slow.png" />);
    await press("Adjust");
    const removed = fetch.mock.calls[0]![1]!.signal!;
    await press("Remove");
    expect(removed.aborted).toBe(true);
    await Promise.resolve();
    expect(screen.queryByRole("application")).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("opens the adjust from outside, only when there is a picture", async () => {
    const control = createRef<ImageCropperControl>();
    const { rerender } = render(
      <ImageCropper label="Cover" controlRef={control} />,
    );
    act(() => control.current!.adjust());
    expect(screen.queryByRole("application")).toBeNull();
    choose();
    await press("Use it");
    await screen.findByText(/400 x 400/);

    act(() => control.current!.adjust());

    expect(screen.getByRole("application")).toHaveFocus();
    await press("Cancel");
    rerender(<ImageCropper label="Cover" controlRef={control} disabled />);
    act(() => control.current!.adjust());
    expect(screen.queryByRole("application")).toBeNull();
  });

  it("keeps one more action beside the picture, but not while cutting", async () => {
    render(
      <ImageCropper
        label="Cover"
        actions={<button type="button">Search</button>}
      />,
    );
    expect(screen.getByRole("button", { name: "Search" })).toBeVisible();

    choose();
    expect(screen.queryByRole("button", { name: "Search" })).toBeNull();

    await press("Use it");
    await screen.findByText(/400 x 400/);
    expect(screen.getByRole("button", { name: "Search" })).toBeVisible();
  });

  it("puts the extra action right under the empty frame, before the hint", () => {
    render(
      <ImageCropper
        label="Cover"
        hint="Wide pictures work best"
        actions={<button type="button">Search</button>}
      />,
    );
    const action = screen.getByRole("button", { name: "Search" });
    const hint = screen.getByText("Wide pictures work best");

    expect(action.parentElement?.previousElementSibling).toHaveClass(
      "frog-image-cropper__frame",
    );
    expect(
      action.compareDocumentPosition(hint) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("lights the empty frame while a file is dragged over it", () => {
    const onDragEnter = vi.fn();
    const onDragLeave = vi.fn();
    render(
      <ImageCropper
        label="Cover"
        labels={{ release: "Solte para usar" }}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
      />,
    );
    const frame = document.querySelector(".frog-image-cropper__frame")!;
    const files = { dataTransfer: { types: ["Files"] } };

    fireEvent.dragEnter(input(), { dataTransfer: { types: ["text/plain"] } });
    expect(frame).not.toHaveAttribute("data-over");

    fireEvent.dragEnter(input(), files);
    expect(frame).toHaveAttribute("data-over");
    expect(screen.getByText("Solte para usar")).toBeVisible();

    fireEvent.dragLeave(input(), files);
    expect(frame).not.toHaveAttribute("data-over");
    expect(onDragEnter).toHaveBeenCalledTimes(2);
    expect(onDragLeave).toHaveBeenCalledOnce();

    fireEvent.dragEnter(input(), files);
    fireEvent.drop(input(), files);
    expect(frame).not.toHaveAttribute("data-over");
  });

  it("names its icon buttons when compact, also when tall", async () => {
    const { rerender } = render(
      <ImageCropper label="Cover" aspect={2 / 3} src="/pond.png" />,
    );
    expect(
      screen.getByRole("button", { name: "Adjust" }),
    ).not.toHaveTextContent("Adjust");
    rerender(<ImageCropper label="Cover" size="sm" src="/pond.png" />);

    for (const name of ["Adjust", "Change", "Remove"]) {
      expect(screen.getByRole("button", { name })).not.toHaveTextContent(name);
    }
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Adjust" })).toHaveFocus();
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

describe("the name of a ready picture", () => {
  it("keeps only the last part of the address, safe for a server", () => {
    expect(nameOf("data:image/png;base64,AAAA")).toBe("picture");
    expect(nameOf("https://cdn.test/covers/kelp%20art.png?w=2#x")).toBe(
      "kelp art.png",
    );
    expect(nameOf("https://cdn.test/a/..%2F..%2Fapp%2Fconfig.png")).toBe(
      "..-..-app-config.png",
    );
    expect(nameOf("https://cdn.test/%0D%0Aevil.png")).toBe("--evil.png");
    expect(nameOf("https://cdn.test/100%.png")).toBe("100%.png");
    expect(nameOf(`https://cdn.test/${"a".repeat(300)}.png`)).toHaveLength(100);
    expect(nameOf("https://cdn.test/")).toBe("picture");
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
