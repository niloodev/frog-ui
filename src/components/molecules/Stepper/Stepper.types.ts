import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface StepperStep {
  label: string;
  description?: ReactNode;
  /** Something has to be fixed here before going on. */
  invalid?: boolean;
}

export interface StepperProps extends Omit<
  HTMLAttributes<HTMLOListElement>,
  "onSelect"
> {
  steps: readonly StepperStep[];
  /** Place of the step being done, from 0. Past the last one, all are done. */
  current: number;
  /** Lets people go back to a step that is done. */
  onStepSelect?: (step: number) => void;
  direction?: "row" | "column";
  /** Read along with each step, in other languages. */
  doneLabel?: string;
  invalidLabel?: string;
  ref?: Ref<HTMLOListElement>;
}
