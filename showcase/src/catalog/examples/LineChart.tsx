import { LineChart } from "@niloodev/frog-ui";

export function Example() {
  return (
    <LineChart
      title="Hours in the pond"
      categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"]}
      formatValue={(hours) => `${hours} h`}
      series={[
        { label: "Ines", values: [12, 19, 15, 28, 24, 31, 42, 38] },
        { label: "Otto", values: [30, 28, 31, 22, 18, 20, 16, 14] },
      ]}
    />
  );
}

export function Area() {
  return (
    <LineChart
      area
      title="Water"
      categories={["Jan", "Mar", "May", "Jul", "Sep", "Nov"]}
      formatValue={(degrees) => `${degrees} °C`}
      series={[{ label: "Degrees", values: [-6, 3, 14, 22, 15, 2] }]}
    />
  );
}
