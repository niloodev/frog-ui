"use client";

import type { CSSProperties } from "react";

import { CheckIcon, IconButton, PipetteIcon } from "@/components/atoms";
import { Tooltip } from "@/components/molecules/Tooltip";

import type { ColorPickerProps, ColorSwatch } from "../../ColorPicker.types";
import { readColor } from "../../ColorPicker.utils";
import { useColorPanel } from "./ColorPanel.hook";

interface ColorPanelProps {
  color: string;
  onChoose: (color: string) => void;
  swatches: readonly ColorSwatch[];
  disabled?: boolean;
  labels?: ColorPickerProps["panelLabels"];
  autoFocus?: boolean;
}

const sayShade = (saturation: number, brightness: number) =>
  `Saturation ${saturation}%, brightness ${brightness}%`;

export function ColorPanel({
  color,
  onChoose,
  swatches,
  disabled,
  labels = {},
  autoFocus = false,
}: ColorPanelProps) {
  const {
    shade = "Shade",
    shadeValue = sayShade,
    hue = "Hue",
    swatches: swatchesLabel = "Ready colors",
    eyeDropper = "Pick from the screen",
  } = labels;
  const { shadeRef, hsv, ...panel } = useColorPanel(
    color,
    onChoose,
    disabled,
    autoFocus,
  );
  const saturation = Math.round(hsv.saturation * 100);
  const brightness = Math.round(hsv.brightness * 100);
  const ready = swatches.flatMap((swatch) => {
    const value = readColor(typeof swatch === "string" ? swatch : swatch.value);
    if (value === undefined) return [];
    return [
      { value, label: typeof swatch === "string" ? value : swatch.label },
    ];
  });

  return (
    <div
      className="frog-color-panel"
      data-disabled={disabled || undefined}
      style={
        {
          "--frog-color-hue": `hwb(${Math.round(hsv.hue)} 0% 0%)`,
          "--frog-color-x": hsv.saturation,
          "--frog-color-y": 1 - hsv.brightness,
          "--frog-color-now": color || "transparent",
        } as CSSProperties
      }
    >
      <div
        ref={shadeRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={shade}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={saturation}
        aria-valuetext={shadeValue(saturation, brightness)}
        aria-disabled={disabled || undefined}
        className="frog-color-panel__shade"
        {...panel.shadeProps}
      >
        <span className="frog-color-panel__mark" />
      </div>
      <div className="frog-color-panel__row">
        <input
          type="range"
          aria-label={hue}
          min={0}
          max={359}
          value={Math.round(hsv.hue) % 360}
          disabled={disabled}
          className="frog-color-panel__hue"
          onChange={(event) =>
            panel.change({ hue: event.target.valueAsNumber })
          }
        />
        {panel.hasEyeDropper && (
          <IconButton
            size="sm"
            variant="outline"
            label={eyeDropper}
            icon={<PipetteIcon />}
            disabled={disabled}
            onClick={panel.pickFromScreen}
          />
        )}
      </div>
      {ready.length > 0 && (
        <div
          role="group"
          aria-label={swatchesLabel}
          className="frog-color-panel__swatches"
        >
          {ready.map(({ value, label }) => {
            const swatch = (
              <button
                key={value}
                type="button"
                aria-label={label}
                aria-pressed={value === color}
                disabled={disabled}
                className="frog-color-panel__swatch"
                style={{ "--frog-color-swatch": value } as CSSProperties}
                onClick={() => onChoose(value)}
              >
                {value === color && <CheckIcon />}
              </button>
            );
            return label === value ? (
              swatch
            ) : (
              <Tooltip key={value} content={label}>
                {swatch}
              </Tooltip>
            );
          })}
        </div>
      )}
    </div>
  );
}
