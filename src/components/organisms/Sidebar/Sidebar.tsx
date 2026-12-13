"use client";

import { useContext } from "react";

import { ChevronsLeftIcon, ChevronsRightIcon } from "@/components/atoms";
import { NavList, Tooltip } from "@/components/molecules";
import { useControllableState } from "@/hooks";
import { cx } from "@/tools";

import { UnfoldedContext } from "./Sidebar.context";
import { useSidebar } from "./Sidebar.hook";
import type { SidebarProps, SidebarSlot } from "./Sidebar.types";

/** The places of an app, with room for a logo above and a person below. */
export function Sidebar({
  label,
  sections,
  activeId,
  onSelect,
  header,
  footer,
  variant = "panel",
  collapsible: canFold = false,
  collapsed: value,
  defaultCollapsed = false,
  onCollapsedChange,
  collapseLabel = "Hide the names",
  expandLabel = "Show the names",
  className,
  ...props
}: SidebarProps) {
  const isUnfolded = useContext(UnfoldedContext);
  const [isFolded, setCollapsed] = useControllableState({
    value,
    defaultValue: defaultCollapsed,
    onChange: onCollapsedChange,
  });
  const collapsed = isFolded && !isUnfolded;
  const collapsible = canFold && !isUnfolded;
  const placesRef = useSidebar(activeId);
  const fill = (slot: SidebarSlot) =>
    typeof slot === "function" ? slot(collapsed) : slot;

  return (
    <div
      data-collapsed={collapsed || undefined}
      className={cx("frog-sidebar", `frog-sidebar--${variant}`, className)}
      {...props}
    >
      {header && <div className="frog-sidebar__head">{fill(header)}</div>}
      <div ref={placesRef} className="frog-sidebar__places">
        <NavList
          label={label}
          sections={sections}
          activeId={activeId}
          onSelect={onSelect}
          iconsOnly={collapsed}
        />
      </div>
      {(footer || collapsible) && (
        <div className="frog-sidebar__foot">
          {collapsible && (
            <div className={cx("frog-nav", collapsed && "frog-nav--icons")}>
              <Tooltip
                content={collapsed ? expandLabel : undefined}
                side="right"
              >
                <button
                  type="button"
                  aria-label={collapsed ? expandLabel : undefined}
                  className="frog-nav__item"
                  onClick={() => setCollapsed(!collapsed)}
                >
                  <span className="frog-nav__icon" aria-hidden="true">
                    {collapsed ? <ChevronsRightIcon /> : <ChevronsLeftIcon />}
                  </span>
                  <span className="frog-nav__text">{collapseLabel}</span>
                </button>
              </Tooltip>
            </div>
          )}
          {fill(footer)}
        </div>
      )}
    </div>
  );
}
