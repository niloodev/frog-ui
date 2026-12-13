import { BarChart } from "@niloodev/frog-ui";

export function Example() {
  return (
    <BarChart
      title="Flies by day"
      categories={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
      series={[{ label: "Flies", values: [24, 38, 31, 45, 52, 70, 63] }]}
    />
  );
}

export function Stacked() {
  return (
    <BarChart
      stacked
      title="Flies by day and hour"
      categories={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
      series={[
        { label: "Day", values: [24, 38, 31, 45, 52, 70, 63] },
        { label: "Night", values: [40, 22, 48, 30, 61, 44, 38] },
      ]}
    />
  );
}

export function Rows() {
  return (
    <BarChart
      showValues
      direction="row"
      title="Time by pond"
      formatValue={(hours) => `${hours} h`}
      categories={["Old mill", "North reeds", "Station", "Low tide"]}
      series={[{ label: "Hours", values: [41, 28, 12, 6] }]}
    />
  );
}
