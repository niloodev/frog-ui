import { cx } from "@/tools";

import { FROG_PATHS } from "./FrogMark.constants";
import type { FrogMarkProps } from "./FrogMark.types";

/**
 * The pixel frog, in the current accent. Move its pupils with
 * `--frog-mark-look-x` (-1 to 1) and `--frog-mark-look-y` (0 to 1, down).
 */
export function FrogMark({
  size = 32,
  animated = false,
  asleep = false,
  label,
  className,
  ...props
}: FrogMarkProps) {
  return (
    <svg
      viewBox="0 0 18 16"
      width={size}
      shapeRendering="crispEdges"
      className={cx("frog-mark", animated && "frog-mark--animated", className)}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      {...props}
    >
      <path className="frog-mark__light" d={FROG_PATHS.light} />
      <path className="frog-mark__body" d={FROG_PATHS.body} />
      <path className="frog-mark__shade" d={FROG_PATHS.shade} />
      <path className="frog-mark__ink" d={FROG_PATHS.ink} />
      {asleep ? (
        <>
          <path className="frog-mark__body" d={FROG_PATHS.eyes} />
          <path className="frog-mark__ink" d={FROG_PATHS.lashes} />
        </>
      ) : (
        <>
          <path className="frog-mark__eyes" d={FROG_PATHS.eyes} />
          <path className="frog-mark__pupils" d={FROG_PATHS.pupils} />
          {animated && <path className="frog-mark__lids" d={FROG_PATHS.eyes} />}
        </>
      )}
    </svg>
  );
}
