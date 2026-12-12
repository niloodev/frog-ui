type Props = Record<string, unknown>;
type Handler = (...values: unknown[]) => void;

/** Handlers where calling `preventDefault` also calls off what the package would do. */
const CAN_REFUSE = new Set([
  "onCancel",
  "onClick",
  "onContextMenu",
  "onKeyDown",
]);

const isPrevented = (event: unknown) =>
  (event as { defaultPrevented?: boolean } | undefined)?.defaultPrevented;

/** Our props over theirs, running both handlers and keeping both descriptions. */
export function mergeProps<TProps extends object>(
  theirs: object,
  ours: TProps,
): TProps {
  const before = theirs as Props;
  const merged: Props = { ...before, ...ours };

  for (const [name, own] of Object.entries(ours)) {
    const other = before[name];
    if (typeof own === "function" && typeof other === "function") {
      merged[name] = (...values: unknown[]) => {
        (other as Handler)(...values);
        if (CAN_REFUSE.has(name) && isPrevented(values[0])) return;
        (own as Handler)(...values);
      };
    }
    if (name === "aria-describedby" && other && own) {
      merged[name] = `${String(other)} ${String(own)}`;
    }
    if (own === undefined) merged[name] = other;
  }
  return merged as TProps;
}
