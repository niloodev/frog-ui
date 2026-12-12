import type { CSSProperties } from "react";

import { RATING_SHAPES } from "../../Rating.constants";
import type { RatingMarkProps } from "./RatingMark.types";

export function RatingMark({ shape, fill }: RatingMarkProps) {
  const paths = RATING_SHAPES[shape];

  return (
    <svg
      viewBox="0 0 14 14"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="frog-rating__mark"
    >
      <path d={paths.outline} className="frog-rating__empty" />
      <g
        className="frog-rating__full"
        style={{ "--frog-rating-cut": `${(1 - fill) * 100}%` } as CSSProperties}
      >
        <path d={paths.outline} />
        <path d={paths.light} className="frog-rating__light" />
        <path d={paths.shade} className="frog-rating__shade" />
      </g>
    </svg>
  );
}
