/** Hue from 0 to 360, saturation and brightness from 0 to 1. */
export interface Hsv {
  hue: number;
  saturation: number;
  brightness: number;
}

/** `#rrggbb` from what people type: `#3bf`, `3BF08C`, ` #3bf08c `. */
export function readColor(text: string) {
  const digits = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text.trim())?.[1];
  if (!digits) return undefined;
  const full =
    digits.length === 3
      ? [...digits].map((digit) => digit + digit).join("")
      : digits;
  return `#${full.toLowerCase()}`;
}

export function toHex({ hue, saturation, brightness }: Hsv) {
  const channel = (offset: number) => {
    const place = (offset + hue / 60) % 6;
    const fall = Math.max(0, Math.min(place, 4 - place, 1));
    const light = brightness * (1 - saturation * fall);
    return Math.round(light * 255)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(5)}${channel(3)}${channel(1)}`;
}

/** A gray has no hue and black has no saturation, so those stay as they were. */
export function toHsv(hex: string, last?: Hsv): Hsv {
  const [red, green, blue] = [1, 3, 5].map(
    (start) => parseInt(hex.slice(start, start + 2), 16) / 255,
  ) as [number, number, number];
  const most = Math.max(red, green, blue);
  const range = most - Math.min(red, green, blue);
  if (most === 0) {
    return {
      hue: last?.hue ?? 0,
      saturation: last?.saturation ?? 0,
      brightness: 0,
    };
  }
  if (range === 0) {
    return { hue: last?.hue ?? 0, saturation: 0, brightness: most };
  }
  const turn =
    most === red
      ? (green - blue) / range
      : most === green
        ? 2 + (blue - red) / range
        : 4 + (red - green) / range;
  return {
    hue: (turn * 60 + 360) % 360,
    saturation: range / most,
    brightness: most,
  };
}
