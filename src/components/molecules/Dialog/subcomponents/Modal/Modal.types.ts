import type { DialogHTMLAttributes, ReactNode, Ref } from "react";

import type { SlotElement } from "@/tools";

/** Content that may need to close what it is in. */
export type ModalContent = ReactNode | ((close: () => void) => ReactNode);

export interface ModalProps extends Omit<
  DialogHTMLAttributes<HTMLDialogElement>,
  "title" | "open" | "children"
> {
  /** Element that opens it, such as a `Button`. Leave it out and use `open` to open it yourself. */
  trigger?: SlotElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: ReactNode;
  /** One or two lines under the title. */
  description?: ReactNode;
  /** Buttons at the end. A function receives `close`. */
  footer?: ModalContent;
  /** Lets Escape, the close button and a press outside close it. */
  dismissible?: boolean;
  /** Only for Escape. The default follows `dismissible`. */
  escapable?: boolean;
  closeLabel?: string;
  /** Where the focus goes when what opened it is no longer there. */
  finalFocus?: () => HTMLElement | null | undefined;
  children?: ModalContent;
  ref?: Ref<HTMLDialogElement>;
}
