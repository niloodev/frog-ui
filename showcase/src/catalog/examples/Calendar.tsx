import { Calendar } from "@niloodev/frog-ui";

export function Example() {
  return <Calendar label="Release day" defaultValue="2026-12-12" />;
}

export function WithLimits() {
  return (
    <Calendar
      label="Visit"
      defaultValue="2026-12-16"
      min="2026-12-07"
      max="2026-12-23"
      isDayOff={(day) => new Date(`${day}T00:00:00Z`).getUTCDay() === 0}
    />
  );
}

export function OtherLanguage() {
  return (
    <Calendar
      label="Dia do lançamento"
      locale="pt-BR"
      defaultValue="2026-12-12"
    />
  );
}
