import { IconButton, XIcon } from "@/components/atoms";
import { ALERT_ICONS } from "@/components/atoms/Alert";
import { cx, toneClass } from "@/tools";

import type { BannerProps } from "./Banner.types";

/** News about the whole app, from edge to edge. For one part of it, use `Alert`. */
export function Banner({
  tone = "info",
  label = "Announcement",
  icon,
  action,
  sticky = false,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
  children,
  ...props
}: BannerProps) {
  const ToneIcon = ALERT_ICONS[tone];

  return (
    <section
      aria-label={label}
      className={cx(
        "frog-banner",
        toneClass(tone),
        sticky && "frog-banner--sticky",
        className,
      )}
      {...props}
    >
      <div className="frog-banner__message">
        {icon !== null && (
          <span className="frog-banner__icon" aria-hidden="true">
            {icon ?? <ToneIcon />}
          </span>
        )}
        <div className="frog-banner__content">
          <div
            role={tone === "danger" ? "alert" : "status"}
            className="frog-banner__text"
          >
            {children}
          </div>
          {action}
        </div>
      </div>
      {onDismiss && (
        <IconButton
          label={dismissLabel}
          icon={<XIcon />}
          size="sm"
          onClick={onDismiss}
        />
      )}
    </section>
  );
}
