import type { Tone } from "@/tools";

import type { AvatarStatus } from "./Avatar.types";

export const AVATAR_TONES: Tone[] = [
  "success",
  "info",
  "warning",
  "highlight",
  "danger",
];

export const STATUS_TONES: Record<AvatarStatus, Tone> = {
  online: "success",
  away: "warning",
  busy: "danger",
  offline: "neutral",
};
