import { clamp } from "@/tools";

export interface Size {
  width: number;
  height: number;
}

/** Part of a picture: its middle from 0 to 1, how close, and quarter turns to the right. */
export interface Crop {
  x: number;
  y: number;
  zoom: number;
  turn: number;
}

export const WHOLE: Crop = { x: 0.5, y: 0.5, zoom: 1, turn: 0 };

/** Size of the picture after its quarter turns. */
export const turned = ({ width, height }: Size, turn: number): Size =>
  turn % 2 ? { width: height, height: width } : { width, height };

/** Size of the cut, in pixels of the picture. */
export function cutSize(natural: Size, aspect: number, crop: Crop): Size {
  const { width, height } = turned(natural, crop.turn);
  const cut = Math.min(width, height * aspect) / crop.zoom;
  return { width: cut, height: cut / aspect };
}

/** Keeps the cut inside the picture. */
export function hold(
  natural: Size,
  aspect: number,
  crop: Crop,
  maxZoom: number,
): Crop {
  const close = { ...crop, zoom: clamp(crop.zoom, 1, maxZoom) };
  const { width, height } = turned(natural, close.turn);
  const cut = cutSize(natural, aspect, close);
  const [edgeX, edgeY] = [cut.width / width / 2, cut.height / height / 2];
  return {
    ...close,
    x: clamp(close.x, edgeX, 1 - edgeX),
    y: clamp(close.y, edgeY, 1 - edgeY),
  };
}

/** The same spot of the picture, after one more quarter turn to the right. */
export const turnOnce = (crop: Crop): Crop => ({
  ...crop,
  x: 1 - crop.y,
  y: crop.x,
  turn: (crop.turn + 1) % 4,
});

/**
 * Where the picture goes behind the window. The size is in percentages of the window;
 * the move is a translate in percentages of the picture, so dragging never redoes the layout.
 */
export function placeBehind(natural: Size, aspect: number, crop: Crop) {
  const { width, height } = turned(natural, crop.turn);
  const cut = cutSize(natural, aspect, crop);
  const across = width / cut.width;
  const down = height / cut.height;
  const percent = (value: number) => `${value * 100}%`;
  return {
    sheet: {
      width: percent(across),
      height: percent(down),
      translate: `${percent(0.5 / across - crop.x)} ${percent(0.5 / down - crop.y)}`,
    },
    picture: {
      width: percent(natural.width / width),
      height: percent(natural.height / height),
      rotate: `${crop.turn * 90}deg`,
    },
  };
}

const UNSAFE = new Set('\\/:*?"<>|');
const isSafe = (letter: string) =>
  letter.charCodeAt(0) > 31 && letter !== "\u007f" && !UNSAFE.has(letter);

function decode(part: string) {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}

/** A file name for a picture that came from an address: no folders, no characters a server could misread, 100 at most. */
export function nameOf(source: string) {
  if (/^(data|blob):/.test(source)) return "picture";
  const last = source.split(/[?#]/)[0]!.split("/").pop() ?? "";
  const name = [...decode(last)]
    .map((letter) => (isSafe(letter) ? letter : "-"))
    .join("");
  return name.slice(-100) || "picture";
}

const ENDINGS: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

interface CutOptions {
  natural: Size;
  aspect: number;
  crop: Crop;
  name: string;
  type: string;
  quality: number;
  outputWidth: number;
}

/** Draws the cut into a new file. Rejects when the browser cannot. */
export async function cutPicture(
  picture: HTMLImageElement,
  { natural, aspect, crop, name, type, quality, outputWidth }: CutOptions,
) {
  const { width, height } = turned(natural, crop.turn);
  const cut = cutSize(natural, aspect, crop);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(Math.min(outputWidth, cut.width)));
  canvas.height = Math.max(1, Math.round(canvas.width / aspect));

  const pen = canvas.getContext("2d")!;
  pen.imageSmoothingQuality = "high";
  pen.translate(canvas.width / 2, canvas.height / 2);
  pen.scale(canvas.width / cut.width, canvas.height / cut.height);
  pen.translate((0.5 - crop.x) * width, (0.5 - crop.y) * height);
  pen.rotate((crop.turn * Math.PI) / 2);
  pen.drawImage(
    picture,
    -natural.width / 2,
    -natural.height / 2,
    natural.width,
    natural.height,
  );

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (made) => (made ? resolve(made) : reject(new Error("Empty picture"))),
      type,
      quality,
    );
  });
  const base = name.replace(/\.[^.]+$/, "") || "picture";
  const file = new File([blob], `${base}.${ENDINGS[blob.type] ?? "png"}`, {
    type: blob.type,
  });
  return { file, width: canvas.width, height: canvas.height };
}
