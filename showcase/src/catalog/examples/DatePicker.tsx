import { DatePicker } from "@niloodev/frog-ui";

export function Example() {
  return <DatePicker label="Release day" defaultValue="2026-12-12" />;
}

export function WithLimits() {
  return (
    <DatePicker
      label="Visit"
      min="2026-12-07"
      max="2026-12-23"
      hint="Between the 7th and the 23rd"
    />
  );
}

export function Inline() {
  return <DatePicker inline label="Day off" defaultValue="2027-03-04" />;
}

export const Preview = Inline;
