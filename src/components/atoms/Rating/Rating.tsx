"use client";

import type { CSSProperties, RefObject } from "react";

import { cx } from "@/tools";

import { useRating } from "./Rating.hook";
import type { RatingProps } from "./Rating.types";
import { RatingMark } from "./subcomponents";

/** Score in stars. Editable by default, one radio per star, or two with `step={0.5}`. */
export function Rating({
  label,
  value,
  defaultValue,
  onValueChange,
  max,
  step = 1,
  readOnly = false,
  clearable = false,
  emptyLabel = "No rating",
  clearLabel = "Clear rating",
  clearHint = "Pick it again or press Delete to clear",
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
    readOnly,
    disabled,
    value,
    defaultValue,
    onValueChange,
    max,
    step,
    name,
    ref,
    clearable,
  });
  const canClear = clearable && !readOnly;
  const classes = cx(
    "frog-rating",
    `frog-rating--${size}`,
    `frog-rating--${shape}`,
    showLabel && "frog-rating--labelled",
    step === 0.5 && !readOnly && "frog-rating--halves",
    className,
  );
  const isEmpty = rating.current === 0;
  const note = rating.clears ? clearLabel : rating.shown === 0 && emptyLabel;
  const texts = [
    `${rating.max}/${rating.max}`,
    `${rating.max - step}/${rating.max}`,
    canClear || isEmpty ? emptyLabel : "",
    canClear ? clearLabel : "",
  ];
  const widest = Math.max(...texts.map(({ length }) => length));
  const score = showValue && (
    <span
      style={
        readOnly
          ? undefined
          : ({ "--frog-rating-room": `${widest}ch` } as CSSProperties)
      }
      className={cx("frog-rating__value", note && "frog-rating__value--empty")}
      aria-hidden="true"
    >
      {note || (
        <>
          <b>{rating.shown}</b>/{rating.max}
        </>
      )}
    </span>
  );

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

  const renderInput = (score: number) => (
    <>
      <input
        type="radio"
        className="frog-rating__input"
        name={rating.groupName}
        value={score}
        checked={rating.current === score}
        tabIndex={isEmpty && score > rating.first ? -1 : undefined}
        onChange={() => rating.select(score)}
        onClick={() => rating.pressAgain(rating.current === score)}
        onKeyDown={(event) =>
          rating.clearByKey(event, rating.current === score)
        }
      />
      <span className="frog-sr-only">
        {scoreLabel?.(score, rating.max) ??
          `${score} ${score === 1 ? shape : `${shape}s`}`}
      </span>
    </>
  );

  return (
    <fieldset
      ref={elementRef as RefObject<HTMLFieldSetElement | null>}
      className={classes}
      disabled={disabled}
      {...props}
      aria-describedby={
        cx(
          props["aria-describedby"],
          isEmpty ? rating.statusId : canClear && rating.hintId,
        ) || undefined
      }
    >
      <legend className={showLabel ? "frog-rating__label" : "frog-sr-only"}>
        {label}
      </legend>
      <span
        key={rating.resets}
        className="frog-rating__stars"
        onPointerLeave={rating.stopPointing}
      >
        {rating.stars.map(({ score, scores, fill }) =>
          scores.length === 1 ? (
            <label
              key={score}
              className="frog-rating__option"
              onPointerEnter={(event) => rating.point(event, score)}
            >
              {renderInput(score)}
              <RatingMark shape={shape} fill={fill} />
            </label>
          ) : (
            <span key={score} className="frog-rating__option">
              {scores.map((half) => (
                <label
                  key={half}
                  className="frog-rating__half"
                  onPointerEnter={(event) => rating.point(event, half)}
                >
                  {renderInput(half)}
                </label>
              ))}
              <RatingMark shape={shape} fill={fill} />
            </span>
          ),
        )}
      </span>
      {score}
      <span id={rating.statusId} role="status" className="frog-sr-only">
        {isEmpty ? emptyLabel : ""}
      </span>
      {canClear && (
        <span id={rating.hintId} hidden>
          {clearHint}
        </span>
      )}
    </fieldset>
  );
}
