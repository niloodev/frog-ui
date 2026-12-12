import type { DialogProps } from "@/components/molecules/Dialog";

export interface DrawerProps extends DialogProps {
  /** Edge of the screen it comes from. */
  side?: "right" | "left" | "bottom";
}
