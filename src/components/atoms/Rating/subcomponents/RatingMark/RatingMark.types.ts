import type { RatingShape } from "../../Rating.types";

export interface RatingMarkProps {
  shape: RatingShape;
  /** From 0 to 1. */
  fill: number;
}
