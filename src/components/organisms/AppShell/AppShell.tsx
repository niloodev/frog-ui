"use client";

import { IconButton, MenuIcon } from "@/components/atoms";
import { Drawer, Topbar } from "@/components/molecules";
import { UnfoldedContext } from "@/components/organisms/Sidebar";
import { cx } from "@/tools";

import { useAppShell } from "./AppShell.hook";
import type { AppShellProps } from "./AppShell.types";

/**
 * The frame of an app: a bar on top, places on the side, the page and a footer.
 * It already draws the `<main>`: do not put another one inside.
 *
 * @example
 * ```tsx
 * <AppShell
 *   brand={<Logo name="POND" size="sm" />}
 *   actions={<CommandPalette items={commands} />}
 *   sidebar={<Sidebar label="Places" sections={places} activeId={place} onSelect={setPlace} />}
 * >
 *   {page}
 * </AppShell>
 * ```
 */
export function AppShell({
  brand,
  title,
  actions,
  sidebar,
  footer,
  skipLabel = "Skip to the content",
  menuLabel = "Menu",
  topbarProps,
  className,
  children,
  ...props
}: AppShellProps) {
  const { mainId, open, setOpen, skip, leave } = useAppShell();

  return (
    <div className={cx("frog-shell", className)} {...props}>
      <a href={`#${mainId}`} className="frog-shell__skip" onClick={skip}>
        {skipLabel}
      </a>
      <Topbar
        {...topbarProps}
        sticky
        title={title}
        brand={
          sidebar ? (
            <>
              <IconButton
                label={menuLabel}
                icon={<MenuIcon />}
                aria-haspopup="dialog"
                aria-expanded={open}
                className="frog-shell__menu"
                onClick={() => setOpen(true)}
              />
              {brand}
            </>
          ) : (
            brand
          )
        }
      >
        {actions}
      </Topbar>
      <div className="frog-shell__body">
        {sidebar && (
          <aside aria-label={menuLabel} className="frog-shell__side">
            {sidebar}
          </aside>
        )}
        <div className="frog-shell__page">
          <main id={mainId} tabIndex={-1} className="frog-shell__main">
            {children}
          </main>
          {footer && <footer className="frog-shell__footer">{footer}</footer>}
        </div>
      </div>
      {sidebar && (
        <Drawer
          side="left"
          size="sm"
          open={open}
          onOpenChange={setOpen}
          title={menuLabel}
          className="frog-shell__drawer"
          onClick={leave}
        >
          <div tabIndex={-1} data-autofocus className="frog-shell__places">
            <UnfoldedContext value>{sidebar}</UnfoldedContext>
          </div>
        </Drawer>
      )}
    </div>
  );
}
