"use client";

import type { ReactNode, Ref } from "react";

import { CheckIcon } from "@/components/atoms";
import { cx } from "@/tools";

import type { useOptionList } from "./OptionList.hook";

interface OptionListViewProps {
  list: ReturnType<typeof useOptionList>["list"];
  popupRef: Ref<HTMLDivElement>;
  label?: string;
  emptyLabel: ReactNode;
  multiple?: boolean;
}

/** The options, on the top layer. The focus stays in the field. */
export function OptionList({
  list,
  popupRef,
  label,
  emptyLabel,
  multiple,
}: OptionListViewProps) {
  return (
    <div
      ref={popupRef}
      popover={list.inline ? undefined : "manual"}
      data-inline={list.inline || undefined}
      className={cx(
        "frog-options frog-popup-panel",
        !list.inline && "frog-popup",
      )}
      onPointerDown={(event) => event.preventDefault()}
    >
      {list.open && (
        <ul
          role="listbox"
          id={`${list.id}-list`}
          aria-label={label}
          aria-multiselectable={multiple}
          className="frog-options__list"
        >
          {list.found.map((option, index) => {
            const off = option.disabled || list.locked;
            return (
              <li
                key={option.value}
                role="option"
                id={`${list.id}-${index}`}
                aria-selected={list.chosen.includes(option.value)}
                aria-disabled={off || undefined}
                data-active={index === list.active || undefined}
                className="frog-options__item"
                onPointerMove={() => !off && list.setActive(index)}
                onClick={() => !off && list.onPick(option)}
              >
                {option.icon && (
                  <span className="frog-options__icon" aria-hidden="true">
                    {option.icon}
                  </span>
                )}
                <span className="frog-options__text">
                  {option.label}
                  {option.description && (
                    <span className="frog-options__description">
                      {option.description}
                    </span>
                  )}
                </span>
                <CheckIcon className="frog-options__check" />
              </li>
            );
          })}
        </ul>
      )}
      <div role="status" className="frog-options__empty">
        {list.open && list.found.length === 0 && emptyLabel}
      </div>
    </div>
  );
}
