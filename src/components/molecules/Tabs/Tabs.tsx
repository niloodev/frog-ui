"use client";

import { useId } from "react";

import { useControllableState, useRovingFocus } from "@/hooks";
import { cx } from "@/tools";

import type { TabsProps } from "./Tabs.types";

/** Shows one panel at a time. Arrow keys change the tab. */
export function Tabs({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  variant = "line",
  className,
  ...props
}: TabsProps) {
  const id = useId();
  const onKeyDown = useRovingFocus("[role=tab]");
  const firstOpen = items.find((item) => !item.disabled);
  const [current, setCurrent] = useControllableState({
    value,
    defaultValue: defaultValue ?? firstOpen?.value ?? "",
    onChange: onValueChange,
  });
  const activeIndex = items.findIndex((item) => item.value === current);
  const active = items[activeIndex];
  const reachable = active && !active.disabled ? active : firstOpen;

  return (
    <div
      className={cx("frog-tabs", `frog-tabs--${variant}`, className)}
      {...props}
    >
      <div
        role="tablist"
        aria-label={label}
        className="frog-tabs__list"
        onKeyDown={onKeyDown}
      >
        {items.map((item, index) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={item === active}
            aria-controls={item === active ? `${id}-panel` : undefined}
            tabIndex={item === reachable ? 0 : -1}
            disabled={item.disabled}
            className="frog-tabs__tab"
            onClick={() => setCurrent(item.value)}
            onFocus={() => setCurrent(item.value)}
          >
            {item.icon && (
              <span className="frog-tabs__icon" aria-hidden="true">
                {item.icon}
              </span>
            )}
            {item.label}
            {item.count !== undefined && (
              <span className="frog-tabs__count">{item.count}</span>
            )}
          </button>
        ))}
      </div>
      {active && (
        <div
          key={active.value}
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${activeIndex}`}
          tabIndex={0}
          className="frog-tabs__panel"
        >
          {active.content}
        </div>
      )}
    </div>
  );
}
