import type { ModalProps } from "./subcomponents";

export type { ModalContent } from "./subcomponents";
export type DialogSize = "sm" | "md" | "lg";

export interface DialogProps extends ModalProps {
  size?: DialogSize;
}
