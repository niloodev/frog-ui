import { Avatar } from "@/components/atoms/Avatar";
import { cx } from "@/tools";

import type { AvatarGroupProps } from "./AvatarGroup.types";

/** Overlapping portraits of a group. */
export function AvatarGroup({
  label,
  people,
  max = 4,
  size = "md",
  moreLabel = (count) => `and ${count} more`,
  className,
  ...props
}: AvatarGroupProps) {
  const shown = people.slice(0, max);
  const hidden = people.length - shown.length;

  return (
    <div
      role="group"
      aria-label={label}
      className={cx("frog-avatar-group", className)}
      {...props}
    >
      {shown.map((person, index) => (
        <Avatar key={`${person.name}-${index}`} size={size} {...person} />
      ))}
      {hidden > 0 && (
        <span className="frog-avatar-group__more">
          <span aria-hidden="true">+{hidden}</span>
          <span className="frog-sr-only">{moreLabel(hidden)}</span>
        </span>
      )}
    </div>
  );
}
