"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, RefObject } from "react";

import { usePopup } from "@/hooks";

import type { ComboboxOption, OptionListProps } from "../../Combobox.types";
import { matches, nextEnabled, toOption } from "../../Combobox.utils";

interface OptionListOptions extends Pick<
  OptionListProps,
  "options" | "filter"
> {
  query: string;
  chosen: readonly string[];
  anchorRef: RefObject<HTMLElement | null>;
  onPick: (option: ComboboxOption) => void;
  onClose?: () => void;
  inline?: boolean;
  /** Shows the list and takes nothing. */
  locked?: boolean;
}

/** Popup list driven from a text field, shared by the fields that choose from many options. */
export function useOptionList({
  options,
  filter = matches,
  query,
  chosen,
  anchorRef,
  onPick,
  onClose,
  inline = false,
  locked = false,
}: OptionListOptions) {
  const id = useId();
  const popupRef = useRef<HTMLDivElement>(null);
  const [opened, setOpen] = useState(false);
  const open = opened || inline;
  const [active, setActive] = useState(-1);

  const all = options.map(toOption);
  const found = query.trim()
    ? all.filter((option) => filter(option, query))
    : all;
  const current = open ? found[active] : undefined;

  const pick = (option: ComboboxOption) => {
    setActive(all.findIndex((other) => other.value === option.value));
    onPick(option);
  };
  const close = () => {
    setOpen(false);
    setActive(-1);
    onClose?.();
  };
  const show = () => {
    if (opened) return;
    const start = found.findIndex((option) => chosen.includes(option.value));
    setActive(start < 0 ? nextEnabled(found, -1, 1) : start);
    setOpen(true);
  };
  usePopup({
    open: open && !inline,
    anchorRef,
    popupRef,
    onClose: close,
    stretch: true,
    shrinks: true,
  });

  useEffect(() => {
    if (!opened) return;
    popupRef.current
      ?.querySelector("[data-active]")
      ?.scrollIntoView?.({ block: "nearest" });
  }, [opened, active, query]);

  /** Call it when the text changes, with the new text. */
  const search = (text: string) => {
    const next = text.trim()
      ? all.filter((option) => filter(option, text))
      : all;
    setActive(nextEnabled(next, -1, 1));
    setOpen(true);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!opened) return show();
      setActive(nextEnabled(found, active, event.key === "ArrowDown" ? 1 : -1));
    }
    if (event.key === "Enter" && (inline ? current : opened)) {
      event.preventDefault();
      if (current && !current.disabled) pick(current);
    }
    if (event.key === "Escape" && opened) {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  };

  return {
    all,
    open,
    show,
    close,
    search,
    onKeyDown,
    field: {
      role: "combobox",
      autoComplete: "off",
      "aria-autocomplete": "list",
      "aria-expanded": open,
      "aria-controls": open ? `${id}-list` : undefined,
      "aria-activedescendant": current ? `${id}-${active}` : undefined,
    } as const,
    popupRef,
    list: {
      id,
      open,
      inline,
      locked,
      found,
      active,
      setActive,
      chosen,
      onPick: pick,
    },
  };
}
