import type { InputHTMLAttributes, ReactNode, Ref } from "react";

import type { FieldOwnProps } from "@/components/atoms";

export interface ImageCropperProps
  extends
    FieldOwnProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "type" | "value" | "defaultValue" | "size" | "multiple" | "src"
    > {
  /** Gets the cut picture, or `null` when it is taken out. Place and camera data do not go along. */
  onFileChange?: (file: File | null) => void;
  /** Current picture, from a source you trust. */
  src?: string;
  /** Width divided by height, such as `16 / 9`. */
  aspect?: number;
  /** Only how the cut looks while choosing. The file is always a rectangle. */
  shape?: "square" | "circle";
  /** Widest the cut gets, in pixels. A small picture is never stretched. */
  outputWidth?: number;
  /** Without it, PNG stays PNG and the rest becomes JPEG. */
  outputType?: "image/png" | "image/jpeg" | "image/webp";
  /** From 0 to 1, for JPEG and WebP. */
  quality?: number;
  /** How many times closer it gets. */
  maxZoom?: number;
  /** Types taken. A comfort, not a protection: check again on the server. */
  accept?: string;
  /** Largest size of the chosen file, in bytes. Check it again on the server. A huge picture can use up the memory of the tab, so set one. */
  maxSize?: number;
  prompt?: ReactNode;
  details?: ReactNode;
  labels?: ImageCropperLabels;
  ref?: Ref<HTMLInputElement>;
}

export interface ImageCropperLabels {
  /** Names the picture while it moves, and how. */
  stage?: string;
  zoom?: string;
  turn?: string;
  done?: string;
  cancel?: string;
  adjust?: string;
  change?: string;
  remove?: string;
  /** Describes the cut picture. */
  result?: string;
  wrongType?: string;
  tooLarge?: string;
  broken?: string;
}
