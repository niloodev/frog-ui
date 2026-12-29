"use client";

import { Fragment, useId } from "react";
import type { MouseEvent, PointerEvent } from "react";

import { CheckIcon, ChevronLeftIcon } from "@/components/atoms";
import { cx } from "@/tools";

import type {
  MenuEntry,
  MenuItem,
  MenuSubmenu,
} from "../../DropdownMenu.types";
import { useMenuList } from "./MenuList.hook";
import { groupEntries } from "./MenuList.utils";
import { MenuBranch } from "./subcomponents";

interface MenuListProps {
  label: string;
  items: readonly MenuEntry[];
  /** Closes and gives the focus back. */
  onClose: () => void;
  /** Closes and lets the focus go on. */
  onLeave: () => void;
  /** Goes back to the menu before this one, when it opened beside another. */
  onBack?: () => void;
  backLabel?: string;
  /** Moves the focus to the first item. Off while the pointer only shows the menu. */
  takesFocus?: boolean;
  /** A pointer opened it: the focus waits on the list, without a ring far from the pointer. */
  isPointed?: boolean;
}

/** The items of a menu, whatever opened it. */
export function MenuList({
  label,
  items,
  onClose,
  onLeave,
  onBack,
  backLabel = "Back",
  takesFocus = true,
  isPointed = false,
}: MenuListProps) {
  const id = useId();
  const {
    listRef,
    onKeyDown,
    showRing,
    branch,
    enter,
    fold,
    comeBack,
    settle,
    point,
  } = useMenuList({ onLeave, onBack, takesFocus, isPointed });
  const leads = items.some(
    (item) =>
      ("icon" in item && item.icon !== undefined) ||
      ("checked" in item && item.checked !== undefined),
  );

  const renderItem = (
    item: MenuItem | MenuSubmenu,
    index: number,
    single = false,
  ) => {
    const isBranch = item.type === "submenu";
    const content = (
      <>
        {leads && (
          <span className="frog-menu__lead" aria-hidden="true">
            {!isBranch && item.checked ? <CheckIcon /> : item.icon}
          </span>
        )}
        <span className="frog-menu__label">{item.label}</span>
        {!isBranch && item.shortcut && (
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
        !isBranch && item.danger && "frog-menu__item--danger",
      ),
      onPointerMove: (event: PointerEvent<HTMLElement>) =>
        point(event, index, isBranch && !item.disabled),
    };
    if (isBranch) {
      const isOpen = branch?.index === index;
      return (
        <MenuBranch
          key={index}
          {...common}
          isOpen={isOpen}
          isEntered={isOpen && branch.isEntered}
          onFold={fold}
          onReach={settle}
          onClick={({ nativeEvent }: MouseEvent) =>
            !item.disabled &&
            enter(
              index,
              (nativeEvent as PointerEvent["nativeEvent"]).pointerType ===
                "touch",
            )
          }
          menu={
            <MenuList
              label={item.label}
              items={item.items}
              onClose={onClose}
              onLeave={onLeave}
              onBack={comeBack}
              backLabel={item.backLabel}
              takesFocus={branch?.isEntered ?? false}
            />
          }
        >
          {content}
        </MenuBranch>
      );
    }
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
      tabIndex={-1}
      className="frog-menu__list"
      onKeyDownCapture={showRing}
      onKeyDown={onKeyDown}
    >
      {onBack && (
        <button
          type="button"
          role="menuitem"
          tabIndex={-1}
          data-item=""
          aria-label={`${backLabel}, ${label}`}
          className="frog-menu__item frog-menu__back"
          onClick={onBack}
        >
          <ChevronLeftIcon />
          <span className="frog-menu__label">{label}</span>
        </button>
      )}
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
