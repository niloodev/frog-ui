"use client";

import { useCallback } from "react";
import type {
  ElementType,
  HTMLAttributes,
  ReactElement,
  Ref,
  RefCallback,
} from "react";

import { mergeProps } from "@/tools/mergeProps";

/** One element that takes a ref and the props of a button, such as `Button`. */
export type SlotElement = ReactElement<Record<string, unknown>>;

/** Says which prop holds the real control, for a component that wraps one. */
export interface SlotHost {
  slotProp?: string;
}

interface SlotProps extends HTMLAttributes<HTMLElement> {
  element: SlotElement;
  ref?: Ref<HTMLElement>;
}

function attach(ref: Ref<HTMLElement> | undefined, node: HTMLElement) {
  if (typeof ref !== "function") {
    if (ref) ref.current = node;
    return () => {
      if (ref) ref.current = null;
    };
  }
  const clean = ref(node);
  return typeof clean === "function" ? clean : () => void ref(null);
}

/** Adds props to an element that came from outside, keeping the ones it had. */
export function Slot({ element, ref, ...added }: SlotProps) {
  const own = element.props;
  const ownRef = own.ref as Ref<HTMLElement> | undefined;
  const Element = element.type as ElementType;
  const { slotProp } = element.type as SlotHost;

  const mergedRef: RefCallback<HTMLElement> = useCallback(
    (node) => {
      if (!node) return;
      const cleanings = [attach(ref, node), attach(ownRef, node)];
      return () => cleanings.forEach((clean) => clean());
    },
    [ref, ownRef],
  );

  if (slotProp) {
    const inner = own[slotProp] as SlotElement;
    return (
      <Element
        {...own}
        {...{
          [slotProp]: <Slot element={inner} ref={ref} {...added} />,
        }}
      />
    );
  }
  return <Element {...own} {...mergeProps(own, added)} ref={mergedRef} />;
}
