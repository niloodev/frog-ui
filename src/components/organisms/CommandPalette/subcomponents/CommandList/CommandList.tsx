"use client";

import { XIcon, IconButton, Kbd, SearchIcon } from "@/components/atoms";

import type {
  CommandItem,
  CommandPaletteProps,
} from "../../CommandPalette.types";
import { useCommandList } from "./CommandList.hook";

interface CommandListProps
  extends
    Pick<CommandPaletteProps, "items" | "emptyLabel" | "hints">,
    Required<
      Pick<
        CommandPaletteProps,
        "label" | "placeholder" | "closeLabel" | "limit" | "moreLabel"
      >
    > {
  onClose: () => void;
}

/** The field and the lines, which start over every time the palette opens. */
export function CommandList({
  items,
  label,
  placeholder,
  emptyLabel,
  closeLabel,
  limit,
  moreLabel,
  hints,
  onClose,
}: CommandListProps) {
  const { listRef, ...list } = useCommandList({ items, limit, onClose });

  const renderContent = (item: CommandItem) => (
    <>
      {item.icon && (
        <span className="frog-palette__icon" aria-hidden="true">
          {item.icon}
        </span>
      )}
      <span className="frog-palette__label">{item.label}</span>{" "}
      {item.note && <span className="frog-palette__note">{item.note}</span>}
      {item.shortcut && (
        <span className="frog-palette__keys">
          {item.shortcut.map((key, index) => (
            <Kbd key={`${index} ${key}`}>{key}</Kbd>
          ))}
        </span>
      )}
    </>
  );

  return (
    <div className="frog-palette__box">
      <div className="frog-palette__field">
        <SearchIcon className="frog-palette__search" />
        <input
          type="text"
          role="combobox"
          data-autofocus
          aria-label={label}
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls={`${list.id}-list`}
          aria-activedescendant={
            list.current ? list.optionId(list.current) : undefined
          }
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder={placeholder}
          className="frog-palette__input"
          value={list.query}
          onChange={(event) => list.type(event.target.value)}
          onKeyDown={list.onKeyDown}
        />
        <IconButton
          label={closeLabel}
          icon={<XIcon />}
          className="frog-palette__close"
          onClick={onClose}
        />
      </div>
      <div ref={listRef} className="frog-palette__scroll">
        <div
          id={`${list.id}-list`}
          role="listbox"
          aria-label={label}
          tabIndex={-1}
          className="frog-palette__list"
        >
          {list.groups.map(({ name, entries }, place) => (
            <div
              key={name}
              role="group"
              aria-labelledby={name ? `${list.id}-group-${place}` : undefined}
              aria-label={name ? undefined : label}
            >
              {name && (
                <div
                  id={`${list.id}-group-${place}`}
                  className="frog-palette__group"
                >
                  {name}
                </div>
              )}
              {entries.map((item) => {
                const shared = {
                  id: list.optionId(item),
                  role: "option",
                  "aria-selected": item === list.current,
                  className: "frog-palette__option",
                  onPointerMove: () => list.point(item),
                  onClick: () => list.choose(item),
                };
                return item.href === undefined ? (
                  <div key={item.id} {...shared}>
                    {renderContent(item)}
                  </div>
                ) : (
                  <a key={item.id} href={item.href} tabIndex={-1} {...shared}>
                    {renderContent(item)}
                  </a>
                );
              })}
            </div>
          ))}
        </div>
        <div role="status" className="frog-palette__status">
          {!list.current &&
            (typeof emptyLabel === "function"
              ? emptyLabel(list.query)
              : emptyLabel)}
          {list.left > 0 && moreLabel(list.left)}
        </div>
      </div>
      {hints && (
        <div className="frog-palette__hints" aria-hidden="true">
          {list.current && (
            <>
              <span>
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd> {hints.move}
              </span>
              <span>
                <Kbd>Enter</Kbd> {hints.choose}
              </span>
            </>
          )}
          <span>
            <Kbd>Esc</Kbd> {hints.close}
          </span>
        </div>
      )}
    </div>
  );
}
