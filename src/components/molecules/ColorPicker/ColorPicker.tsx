"use client";

import { IconButton, Input, PaletteIcon } from "@/components/atoms";
import { cx } from "@/tools";

import { useColorPicker } from "./ColorPicker.hook";
import type { ColorPickerProps } from "./ColorPicker.types";
import { ColorPanel } from "./subcomponents";

/** A color, typed as a code or picked by eye. */
export function ColorPicker({
  value,
  defaultValue,
  onValueChange,
  swatches = [],
  inline = false,
  invalidLabel = "Use a code such as #3bf08c",
  openLabel = "Open the colors",
  dialogLabel = "Colors",
  panelLabels,
  suffix,
  className,
  error,
  placeholder = "#3bf08c",
  onBlur,
  onKeyDown,
  ref,
  ...props
}: ColorPickerProps) {
  const { inputRef, popupRef, buttonRef, ...picker } = useColorPicker({
    value,
    defaultValue,
    onValueChange,
    inline,
    ref,
  });
  const isOff = props.disabled || props.readOnly;

  const panel = (
    <ColorPanel
      color={picker.color}
      onChoose={picker.choose}
      swatches={swatches}
      disabled={isOff}
      labels={panelLabels}
      autoFocus={!inline}
    />
  );

  return (
    <div
      data-inline={inline || undefined}
      className={cx("frog-color-picker", className)}
    >
      <Input
        ref={inputRef}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder={placeholder}
        {...props}
        error={error || (picker.isWrong && invalidLabel)}
        value={picker.text}
        onValueChange={picker.type}
        onBlur={(event) => {
          onBlur?.(event);
          picker.check();
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.key === "Enter" && picker.settle()) event.preventDefault();
        }}
        icon={
          <span
            className="frog-color-picker__chip"
            data-empty={!picker.color || undefined}
            style={{ background: picker.color || undefined }}
          />
        }
        suffix={
          inline ? (
            suffix
          ) : (
            <>
              {suffix}
              <IconButton
                ref={buttonRef}
                label={openLabel}
                icon={<PaletteIcon />}
                size="sm"
                aria-haspopup="dialog"
                aria-expanded={picker.open}
                aria-controls={picker.open ? picker.popupId : undefined}
                disabled={isOff}
                className="frog-color-picker__button"
                onClick={() => picker.setOpen(!picker.open)}
              />
            </>
          )
        }
      />
      {inline ? (
        panel
      ) : (
        <div
          ref={popupRef}
          id={picker.popupId}
          popover="manual"
          role="dialog"
          aria-label={dialogLabel}
          className="frog-color-picker__popup frog-popup frog-popup-panel"
          {...picker.popupProps}
        >
          {picker.open && panel}
        </div>
      )}
    </div>
  );
}
