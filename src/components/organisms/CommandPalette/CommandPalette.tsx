"use client";

import { Modal } from "@/components/molecules/Dialog";
import { cx } from "@/tools";

import { useCommandPalette } from "./CommandPalette.hook";
import type { CommandPaletteProps } from "./CommandPalette.types";
import { CommandList } from "./subcomponents";

const HINTS = { move: "move", choose: "choose", close: "close" };

/**
 * Goes anywhere and does anything by typing a few letters. Opens with Ctrl K.
 *
 * @example
 * ```tsx
 * <CommandPalette
 *   items={[
 *     { id: "inbox", label: "Inbox", group: "Go to", href: "/inbox" },
 *     { id: "new", label: "New save", group: "Do", keywords: ["create"], onSelect: create },
 *   ]}
 * />
 * ```
 */
export function CommandPalette({
  items,
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  hotkey = "k",
  label = "Commands",
  placeholder = "Type a command or a place",
  emptyLabel = "Nothing found",
  closeLabel = "Close",
  limit = 50,
  moreLabel = (count) => `${count} more. Keep typing.`,
  hints = HINTS,
  className,
  ...props
}: CommandPaletteProps) {
  const palette = useCommandPalette({
    open,
    defaultOpen,
    onOpenChange,
    hotkey,
  });

  return (
    <Modal
      bare
      trigger={trigger}
      open={palette.open}
      onOpenChange={palette.setOpen}
      title={label}
      className={cx("frog-dialog frog-palette", className)}
      {...props}
    >
      <CommandList
        items={items}
        label={label}
        placeholder={placeholder}
        emptyLabel={emptyLabel}
        closeLabel={closeLabel}
        limit={limit}
        moreLabel={moreLabel}
        hints={hints}
        onClose={() => palette.setOpen(false)}
      />
    </Modal>
  );
}

CommandPalette.slotProp = "trigger";
