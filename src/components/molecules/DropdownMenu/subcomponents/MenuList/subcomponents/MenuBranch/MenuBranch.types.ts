import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface MenuBranchProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isOpen: boolean;
  /** Someone chose to go in, not only pointed at it. */
  isEntered: boolean;
  /** Closes only this menu. */
  onFold: () => void;
  /** The pointer reached the menu beside, so it stays. */
  onReach: () => void;
  /** The list of the menu beside, drawn while it is open. */
  menu: ReactNode;
}
