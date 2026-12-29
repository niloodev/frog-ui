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
  /** Current picture, from a source you trust. `Adjust` cuts it again: `data:` and `blob:` always work, another site only with CORS. */
  src?: string;
  /** Width divided by height, such as `16 / 9`. The empty area takes this shape too. */
  aspect?: number;
  /** `sm` fits an avatar or an icon: narrower, with icon buttons that show their name on hover and focus. A tall `aspect` gets those buttons too. */
  size?: "sm" | "md";
  /** One more thing to do with the picture, such as searching for one. Sits in the bar, and under the empty area. In a compact cropper, an `IconButton` in a `Tooltip` matches the rest of the bar. */
  actions?: ReactNode;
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
  /** Handle to open it from outside, such as from a menu. `ref` is the native input. */
  controlRef?: Ref<ImageCropperControl>;
  ref?: Ref<HTMLInputElement>;
}

export interface ImageCropperControl {
  /** Cuts the current picture again, like the button of the bar. Does nothing without a picture, while one is being cut or when disabled. */
  adjust: () => void;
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
  /** When `src` cannot be read to cut it again. */
  unreachable?: string;
  /** In place of `details` while a file is dragged over the empty area. */
  release?: string;
}
