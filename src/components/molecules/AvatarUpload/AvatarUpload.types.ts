import type { InputHTMLAttributes, ReactNode, Ref } from "react";

import type { AvatarProps } from "@/components/atoms";

export interface AvatarUploadProps
  extends
    Pick<AvatarProps, "initials" | "tone">,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "type" | "value" | "defaultValue" | "size" | "multiple" | "src"
    > {
  /** What it is, such as "Profile picture". */
  label: string;
  /** Person or thing, for the initials and the color. */
  person: string;
  /** Current picture, from a source you trust. */
  src?: string;
  /** Gets the new picture, or `null` when it is taken out. */
  onFileChange?: (file: File | null) => void;
  /** Types taken. A help, not a guard: check again on the server. The default `image/*` takes SVG, which can carry scripts when served from your own address. */
  accept?: string;
  /** Largest size, in bytes. Check it again on the server. */
  maxSize?: number;
  hint?: ReactNode;
  error?: ReactNode;
  changeLabel?: string;
  removeLabel?: string;
  typeLabel?: string;
  sizeLabel?: string;
  ref?: Ref<HTMLInputElement>;
}
