import { Avatar, ChevronsUpDownIcon, VisuallyHidden } from "@/components/atoms";
import { DropdownMenu } from "@/components/molecules/DropdownMenu";
import { cx } from "@/tools";

import type { UserMenuProps } from "./UserMenu.types";

/** Who is signed in, and what they can do about it. */
export function UserMenu({
  name,
  detail,
  src,
  tone,
  initials,
  status,
  statusLabel = status,
  items,
  side,
  align,
  compact = false,
  label = "Account",
  className,
  ...props
}: UserMenuProps) {
  return (
    <DropdownMenu
      label={label}
      items={compact ? [{ type: "heading", label: name }, ...items] : items}
      className="frog-user-menu__list"
      side={side}
      align={align}
      trigger={
        <button
          type="button"
          className={cx(
            "frog-user-menu",
            compact && "frog-user-menu--compact",
            className,
          )}
          {...props}
        >
          <Avatar
            decorative
            name={name}
            src={src}
            tone={tone}
            initials={initials}
            status={status}
          />
          {compact ? (
            <VisuallyHidden>
              {label}: {name}
            </VisuallyHidden>
          ) : (
            <>
              <span className="frog-user-menu__who">
                <span className="frog-user-menu__name" title={name}>
                  {name}
                </span>{" "}
                {detail && (
                  <span className="frog-user-menu__detail">{detail}</span>
                )}
              </span>
              <ChevronsUpDownIcon className="frog-user-menu__icon" />
            </>
          )}
          {status && <VisuallyHidden>, {statusLabel}</VisuallyHidden>}
        </button>
      }
    />
  );
}
