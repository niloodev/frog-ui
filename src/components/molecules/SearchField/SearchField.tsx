"use client";

import { IconButton, Input, Kbd, SearchIcon, XIcon } from "@/components/atoms";

import { useSearchField } from "./SearchField.hook";
import type { SearchFieldProps } from "./SearchField.types";

/** Text field for filtering and searching. Esc clears it. */
export function SearchField({
  value,
  defaultValue,
  onValueChange,
  shortcut,
  clearLabel = "Clear search",
  ref,
  onKeyDown,
  ...props
}: SearchFieldProps) {
  const { inputRef, query, setQuery, clear } = useSearchField({
    value,
    defaultValue,
    onValueChange,
    ref,
  });

  const locked = props.disabled || props.readOnly;

  return (
    <Input
      ref={inputRef}
      type="search"
      icon={<SearchIcon />}
      value={query}
      onValueChange={setQuery}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === "Escape" && query && !locked) {
          event.preventDefault();
          clear();
        }
      }}
      suffix={
        query && !locked ? (
          <IconButton
            label={clearLabel}
            icon={<XIcon />}
            size="sm"
            className="frog-search-field__clear"
            onClick={clear}
          />
        ) : (
          !query &&
          shortcut && (
            <span className="frog-search-field__keys" aria-hidden="true">
              {shortcut.map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </span>
          )
        )
      }
      {...props}
    />
  );
}
