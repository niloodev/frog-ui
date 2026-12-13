"use client";

import { Fragment, useId } from "react";
import type { PointerEvent } from "react";

import { CheckIcon } from "@/components/atoms";
import { cx } from "@/tools";

import type { MenuEntry, MenuItem } from "../../DropdownMenu.types";
import { useMenuList } from "./MenuList.hook";
import { groupEntries } from "./MenuList.utils";

interface MenuListProps {
  label: string;
  items: readonly MenuEntry[];
  /** Closes and gives the focus back. */
  onClose: () => void;
  /** Closes and lets the focus go on. */
  onLeave: () => void;
}

/** The items of a menu, whatever opened it. */
export function MenuList({ label, items, onClose, onLeave }: MenuListProps) {
  const id = useId();
  const { listRef, onKeyDown } = useMenuList(onLeave);
  const leads = items.some(
    (item) =>
      ("icon" in item && item.icon !== undefined) ||
      ("checked" in item && item.checked !== undefined),
  );

  const renderItem = (item: MenuItem, index: number, single = false) => {
    const content = (
      <>
        {leads && (
          <span className="frog-menu__lead" aria-hidden="true">
            {item.checked ? <CheckIcon /> : item.icon}
          </span>
        )}
        <span className="frog-menu__label">{item.label}</span>
        {item.shortcut && (
          <kbd className="frog-menu__shortcut">{item.shortcut}</kbd>
        )}
      </>
    );
    const common = {
      tabIndex: -1,
      "data-item": item.label,
      "aria-disabled": item.disabled || undefined,
      className: cx(
        "frog-menu__item",
        item.danger && "frog-menu__item--danger",
      ),
      onPointerMove: (event: PointerEvent<HTMLElement>) =>
        event.currentTarget.focus({ preventScroll: true }),
    };
    const choose = () => {
      onClose();
      item.onSelect?.();
    };

    if (item.href !== undefined && !item.disabled) {
      return (
        <a
          key={index}
          role="menuitem"
          href={item.href}
          {...common}
          onClick={choose}
        >
          {content}
        </a>
      );
    }
    return (
      <button
        key={index}
        type="button"
        role={
          item.checked === undefined
            ? "menuitem"
            : single
              ? "menuitemradio"
              : "menuitemcheckbox"
        }
        aria-checked={item.checked}
        {...common}
        onClick={() => !item.disabled && choose()}
      >
        {content}
      </button>
    );
  };

  return (
    <div
      ref={listRef}
      role="menu"
      aria-label={label}
      className="frog-menu__list"
      onKeyDown={onKeyDown}
    >
      {groupEntries(items).map((group, place) => {
        const content = group.items.map(({ item, index }) =>
          renderItem(item, index, group.single),
        );
        return (
          <Fragment key={place}>
            {group.line && <div role="separator" className="frog-menu__line" />}
            {group.heading ? (
              <div role="group" aria-labelledby={`${id}-${place}`}>
                <div id={`${id}-${place}`} className="frog-menu__heading">
                  {group.heading}
                </div>
                {content}
              </div>
            ) : (
              content
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
