"use client";

import type { CSSProperties } from "react";

import { Button, IconButton, XIcon } from "@/components/atoms";
import { ALERT_ICONS } from "@/components/atoms/Alert";
import { cx, toneClass } from "@/tools";

import type { ToastEntry } from "../../Toaster.types";
import { useToast } from "./Toast.hook";

const ON_SCREEN = 6000;

interface ToastProps {
  entry: ToastEntry;
  paused: boolean;
  dismissLabel: string;
}

export function Toast({ entry, paused, dismissLabel }: ToastProps) {
  const { id, title, description, tone = "info", action } = entry;
  const stays = tone === "danger" || action !== undefined;
  const { duration = stays ? Infinity : ON_SCREEN } = entry;
  const { leaving, moved, spent, leave } = useToast(id, duration, paused);
  const ToneIcon = ALERT_ICONS[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : undefined}
      data-moved={moved || undefined}
      data-leaving={leaving || undefined}
      className={cx("frog-toast", toneClass(tone))}
      style={
        Number.isFinite(duration)
          ? ({
              "--frog-toast-time": `${duration}ms`,
              "--frog-toast-spent": `${-spent}ms`,
            } as CSSProperties)
          : undefined
      }
    >
      <span className="frog-toast__icon" aria-hidden="true">
        <ToneIcon />
      </span>
      <div
        className={cx(
          "frog-toast__body",
          Boolean(description) && "frog-toast__body--long",
        )}
      >
        <div className="frog-toast__title">{title}</div>
        {description}
      </div>
      {action && (
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            if (leaving) return;
            leave();
            action.onClick();
          }}
        >
          {action.label}
        </Button>
      )}
      <IconButton
        label={dismissLabel}
        icon={<XIcon />}
        size="sm"
        onClick={leave}
      />
      {Number.isFinite(duration) && (
        <span className="frog-toast__time" aria-hidden="true" />
      )}
    </div>
  );
}
