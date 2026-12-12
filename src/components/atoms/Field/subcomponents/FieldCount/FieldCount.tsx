const CLOSE_TO_FULL = 0.9;

/** How much of a limit was used. It only raises its voice near the end. */
export function FieldCount({ used, max }: { used: number; max?: number }) {
  return (
    <span
      className="frog-field__count"
      data-close={(max && used / max >= CLOSE_TO_FULL) || undefined}
    >
      {max ? `${used} / ${max}` : used}
    </span>
  );
}
