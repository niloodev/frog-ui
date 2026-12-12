"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";

const COLUMNS = 3;
const MOVES: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -COLUMNS,
  ArrowDown: COLUMNS,
};

interface PeriodGridProps {
  label: string;
  /** Twelve years or twelve months. */
  periods: readonly {
    id: number;
    label: string;
    current: boolean;
    disabled: boolean;
  }[];
  onPick: (id: number) => void;
  onTurn: (direction: 1 | -1) => void;
}

/** Shortcut to a far month: twelve keys at a time. */
export function PeriodGrid({
  label,
  periods,
  onPick,
  onTurn,
}: PeriodGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const keys = [
      ...(gridRef.current?.querySelectorAll("button") ?? []),
    ].filter((key) => key.ariaDisabled !== "true");
    (keys.find((key) => key.ariaPressed === "true") ?? keys[0])?.focus();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "PageUp" || event.key === "PageDown") {
      event.preventDefault();
      onTurn(event.key === "PageDown" ? 1 : -1);
    }
    const move = MOVES[event.key];
    if (!move) return;
    event.preventDefault();
    const keys = [...event.currentTarget.querySelectorAll("button")];
    keys[keys.indexOf(event.target as HTMLButtonElement) + move]?.focus();
  };

  return (
    <div
      ref={gridRef}
      role="group"
      aria-label={label}
      className="frog-calendar__periods"
      onKeyDown={onKeyDown}
    >
      {periods.map((period, index) => (
        <button
          key={index}
          type="button"
          aria-pressed={period.current}
          aria-disabled={period.disabled || undefined}
          className="frog-calendar__period"
          onClick={() => !period.disabled && onPick(period.id)}
        >
          {period.label}
        </button>
      ))}
    </div>
  );
}
