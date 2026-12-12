import { XIcon } from "@/components/atoms/Icon";
import { IconButton } from "@/components/atoms/IconButton";
import { cx, toneClass } from "@/tools";

import { ALERT_ICONS } from "./Alert.constants";
import type { AlertProps } from "./Alert.types";

/** Message that stays in the page. `danger` interrupts screen readers. */
export function Alert({
  tone = "info",
  title,
  icon,
  action,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
  children,
  ...props
}: AlertProps) {
  const ToneIcon = ALERT_ICONS[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cx("frog-alert", toneClass(tone), className)}
      {...props}
    >
      {icon !== null && (
        <span className="frog-alert__icon" aria-hidden="true">
          {icon ?? <ToneIcon />}
        </span>
      )}
      <div className="frog-alert__body">
        {title && <div className="frog-alert__title">{title}</div>}
        {children}
        {action && <div className="frog-alert__action">{action}</div>}
      </div>
      {onDismiss && (
        <IconButton
          label={dismissLabel}
          icon={<XIcon />}
          size="sm"
          className="frog-alert__dismiss"
          onClick={onDismiss}
        />
      )}
    </div>
  );
}
