"use client";

import type { RefObject } from "react";

import { cx } from "@/tools";

import { useRating } from "./Rating.hook";
import type { RatingProps } from "./Rating.types";
import { RatingMark } from "./subcomponents";

/** Score in stars. Editable by default, one radio per star. */
export function Rating({
  label,
  value,
  defaultValue,
  onValueChange,
  max,
  readOnly = false,
  clearable = false,
  emptyLabel = "No rating",
  disabled = false,
  showLabel = false,
  showValue = false,
  name,
  size = "md",
  shape = "star",
  scoreLabel,
  className,
  ref,
  ...props
}: RatingProps) {
  const { elementRef, ...rating } = useRating({
    value,
    defaultValue,
    onValueChange,
    max,
    name,
    ref,
    clearable,
  });
  const classes = cx(
    "frog-rating",
    `frog-rating--${size}`,
    `frog-rating--${shape}`,
    showLabel && "frog-rating--labelled",
    clearable && !readOnly && "frog-rating--clearable",
    className,
  );
  const isEmpty = rating.current === 0;
  const score =
    showValue &&
    (isEmpty ? (
      <span
        className="frog-rating__value frog-rating__value--empty"
        aria-hidden="true"
      >
        {emptyLabel}
      </span>
    ) : (
      <>
        <span className="frog-rating__value" aria-hidden="true">
          <b>{rating.current}</b>/{rating.max}
        </span>
        {clearable && !readOnly && (
          <span
            className="frog-rating__value frog-rating__value--empty frog-rating__preview"
            aria-hidden="true"
          >
            {emptyLabel}
          </span>
        )}
      </>
    ));

  if (readOnly) {
    return (
      <span ref={elementRef} className={classes} {...props}>
        {showLabel && (
          <span className="frog-rating__label" aria-hidden="true">
            {label}
          </span>
        )}
        <span
          role="img"
          aria-label={`${label}: ${
            isEmpty
              ? emptyLabel
              : (scoreLabel?.(rating.current, rating.max) ??
                `${rating.current} out of ${rating.max}`)
          }`}
          className="frog-rating__stars"
        >
          {rating.stars.map((star) => (
            <RatingMark key={star.score} shape={shape} fill={star.fill} />
          ))}
        </span>
        {score}
      </span>
    );
  }

  return (
    <fieldset
      ref={elementRef as RefObject<HTMLFieldSetElement | null>}
      className={classes}
      disabled={disabled}
      {...props}
      aria-describedby={
        cx(props["aria-describedby"], isEmpty && rating.statusId) || undefined
      }
    >
      <legend className={showLabel ? "frog-rating__label" : "frog-sr-only"}>
        {label}
      </legend>
      <span key={rating.resets} className="frog-rating__stars">
        {rating.stars.map((star) => (
          <label key={star.score} className="frog-rating__option">
            <input
              type="radio"
              className="frog-rating__input"
              name={rating.groupName}
              value={star.score}
              checked={star.checked}
              tabIndex={rating.current === 0 && star.score > 1 ? -1 : undefined}
              onChange={() => rating.select(star.score)}
              onClick={() => rating.pressAgain(star.checked)}
              onKeyDown={(event) => rating.clearByKey(event, star.checked)}
            />
            <span className="frog-sr-only">
              {scoreLabel?.(star.score, rating.max) ??
                `${star.score} ${star.score === 1 ? shape : `${shape}s`}`}
            </span>
            <RatingMark shape={shape} fill={star.fill} />
          </label>
        ))}
      </span>
      {score}
      <span id={rating.statusId} role="status" className="frog-sr-only">
        {isEmpty ? emptyLabel : ""}
      </span>
    </fieldset>
  );
}
