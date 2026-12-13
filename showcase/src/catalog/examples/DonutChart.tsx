import { DonutChart } from "@niloodev/frog-ui";

export function Example() {
  return (
    <DonutChart
      title="What we watch"
      totalLabel="titles"
      parts={[
        { label: "Series", value: 42 },
        { label: "Film", value: 28 },
        { label: "Podcast", value: 14 },
        { label: "Book", value: 9 },
      ]}
    />
  );
}
