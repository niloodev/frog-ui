"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

import { Button, IconButton, Spinner } from "@/components/atoms";
import { Tooltip } from "@/components/molecules/Tooltip";

interface CropActionProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  label: string;
  icon: ReactNode;
  variant: "secondary" | "ghost";
  /** Only the icon, with the name on hover and focus. */
  compact: boolean;
  loading?: boolean;
  "data-start"?: boolean;
}

/** A button of the bar, with its words or, when compact, only its icon. */
export function CropAction({
  label,
  icon,
  variant,
  compact,
  loading = false,
  onClick,
  ...props
}: CropActionProps) {
  if (!compact) {
    return (
      <Button
        size="sm"
        variant={variant}
        icon={icon}
        loading={loading}
        onClick={onClick}
        {...props}
      >
        {label}
      </Button>
    );
  }
  return (
    <Tooltip content={label}>
      <IconButton
        size="sm"
        variant={variant === "secondary" ? "outline" : "ghost"}
        label={label}
        icon={
          loading ? <Spinner label={null} variant="line" size="sm" /> : icon
        }
        aria-busy={loading || undefined}
        aria-disabled={loading || undefined}
        onClick={loading ? undefined : onClick}
        {...props}
      />
    </Tooltip>
  );
}
