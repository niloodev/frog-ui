import type { Tone } from "@/tools";

import { AVATAR_TONES } from "./Avatar.constants";

/** Same name, same color, on every screen. */
export function toneOf(name: string): Tone {
  let hash = 7;
  for (const letter of name) {
    hash = (hash * 31 + letter.codePointAt(0)!) % 9973;
  }
  return AVATAR_TONES[hash % AVATAR_TONES.length]!;
}
