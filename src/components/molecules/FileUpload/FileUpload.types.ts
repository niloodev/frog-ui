import type { InputHTMLAttributes, ReactNode, Ref } from "react";

import type { FieldOwnProps } from "@/components/atoms";

export interface FileRejection {
  file: File;
  reason: "type" | "size" | "count";
}

export interface FileUploadProps
  extends
    FieldOwnProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "type" | "value" | "defaultValue" | "size"
    > {
  value?: readonly File[];
  onValueChange?: (files: File[]) => void;
  /** Gets the files that were refused, and why. */
  onReject?: (rejections: FileRejection[]) => void;
  /** Largest size of each file, in bytes. A comfort, not a protection: check again on the server. */
  maxSize?: number;
  /** How many files fit, with `multiple`. */
  maxFiles?: number;
  /** First line of the drop area. */
  prompt?: ReactNode;
  /** Second line. */
  details?: ReactNode;
  /** Drawn beside each file, such as a ProgressBar. */
  renderStatus?: (file: File) => ReactNode;
  removeLabel?: (name: string) => string;
  /** Explains a refusal, in other languages. */
  rejectionLabel?: (rejection: FileRejection) => string;
  ref?: Ref<HTMLInputElement>;
}
