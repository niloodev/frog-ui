"use client";

import { cx } from "@/tools";

import { useGridBackground } from "./GridBackground.hook";
import type { GridBackgroundProps } from "./GridBackground.types";

/** Blueprint grid behind the content of a positioned parent. */
export function GridBackground({
  interactive = false,
  drift = false,
  fixed = false,
  fade = false,
  className,
  ref,
  ...props
}: GridBackgroundProps) {
  const gridRef = useGridBackground({ interactive, drift, ref });

  return (
    <div
      ref={gridRef}
      aria-hidden="true"
      className={cx(
        "frog-grid",
        fixed && "frog-grid--fixed",
        drift && "frog-grid--drift",
        fade && "frog-grid--fade",
        className,
      )}
      {...props}
    >
      <div className="frog-grid__lean">
        <div className="frog-grid__sway-x">
          <div className="frog-grid__sway-y">
            <div className="frog-grid__mask">
              <div className="frog-grid__lines" />
            </div>
          </div>
        </div>
      </div>
      {interactive && (
        <div className="frog-grid__light">
          <div className="frog-grid__glow" />
        </div>
      )}
    </div>
  );
}
