import { CheckIcon } from "@/components/atoms";
import { cx } from "@/tools";

import type { StepperProps } from "./Stepper.types";

/** Where someone is in a task with a fixed order, and what is left. */
export function Stepper({
  steps,
  current,
  onStepSelect,
  direction = "row",
  doneLabel = "done",
  invalidLabel = "needs attention",
  className,
  ...props
}: StepperProps) {
  return (
    <ol
      role="list"
      className={cx("frog-stepper", `frog-stepper--${direction}`, className)}
      {...props}
    >
      {steps.map(({ label, description, invalid }, index) => {
        const isDone = index < current;
        const note = invalid ? invalidLabel : isDone && doneLabel;
        const content = (
          <>
            <span className="frog-stepper__mark" aria-hidden="true">
              {invalid ? "!" : isDone ? <CheckIcon /> : index + 1}
            </span>
            <span className="frog-stepper__text">
              <span className="frog-stepper__label">{label}</span>
              {note && <span className="frog-sr-only">, {note}</span>}
              {description && (
                <span className="frog-stepper__description">{description}</span>
              )}
            </span>
          </>
        );

        return (
          <li
            key={`${index} ${label}`}
            aria-current={index === current ? "step" : undefined}
            data-done={isDone || undefined}
            data-invalid={invalid || undefined}
            className="frog-stepper__step"
          >
            {onStepSelect && isDone ? (
              <button
                type="button"
                className="frog-stepper__body"
                onClick={() => onStepSelect(index)}
              >
                {content}
              </button>
            ) : (
              <div className="frog-stepper__body">{content}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
