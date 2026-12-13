import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

import type { AvatarProps } from "@/components/atoms";
import type { DropdownMenuProps } from "@/components/molecules/DropdownMenu";

export interface UserMenuProps
  extends
    Pick<AvatarProps, "src" | "tone" | "initials" | "status" | "statusLabel">,
    Pick<DropdownMenuProps, "items" | "side" | "align">,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "name"> {
  name: string;
  /** Under the name, such as an email or a role. */
  detail?: ReactNode;
  /** Only the avatar, for a narrow bar. */
  compact?: boolean;
  /** Name of the menu. */
  label?: string;
  ref?: Ref<HTMLButtonElement>;
}
