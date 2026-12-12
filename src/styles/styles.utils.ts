type Rgb = [number, number, number];

/** Returns a resolver that follows `var()` references down to a hex color. */
export function readTokens(sources: string[]) {
  const values = new Map(
    sources.flatMap((source) =>
      [...source.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(
        (match) => [match[1]!, match[2]!] as const,
      ),
    ),
  );

  return function resolve(name: string): Rgb {
    const value = values.get(name);
    if (!value) throw new Error(`Unknown token ${name}`);
    const reference = /^var\((--[\w-]+)\)$/.exec(value);
    if (reference) return resolve(reference[1]!);
    const hex = /^#([0-9a-f]{6})$/.exec(value);
    if (!hex) throw new Error(`${name} is not a hex color: ${value}`);
    return [0, 2, 4].map((at) =>
      parseInt(hex[1]!.slice(at, at + 2), 16),
    ) as Rgb;
  };
}

export function mix(color: Rgb, base: Rgb, amount: number): Rgb {
  return color.map(
    (channel, index) => channel * amount + base[index]! * (1 - amount),
  ) as Rgb;
}

function luminance(color: Rgb): number {
  const [red, green, blue] = color.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }) as Rgb;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** WCAG contrast ratio between two opaque colors. */
export function contrast(first: Rgb, second: Rgb): number {
  const [light, dark] = [luminance(first), luminance(second)].toSorted(
    (a, b) => b - a,
  );
  return (light! + 0.05) / (dark! + 0.05);
}
