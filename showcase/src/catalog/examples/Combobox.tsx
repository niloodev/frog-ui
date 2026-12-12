import { Combobox } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Combobox
      label="Home pond"
      placeholder="Type to search"
      options={[
        { value: "north", label: "North pond", description: "Quiet, cold" },
        { value: "mill", label: "Old mill", description: "Crowded at night" },
        { value: "marsh", label: "São Tomé marsh", description: "Warm" },
        {
          value: "moon",
          label: "Moon lake",
          description: "Closed",
          disabled: true,
        },
      ]}
    />
  );
}

export function PlainText() {
  return (
    <Combobox
      label="Region"
      defaultValue="PAL"
      options={["PAL", "NTSC-U", "NTSC-J", "SECAM"]}
    />
  );
}

export function Inline() {
  return (
    <Combobox
      inline
      label="Region"
      defaultValue="NTSC-J"
      options={["PAL", "NTSC-U", "NTSC-J", "SECAM"]}
    />
  );
}

export function Preview() {
  return (
    <Combobox
      inline
      label="Home pond"
      defaultValue="mill"
      options={[
        { value: "north", label: "North pond", description: "Quiet, cold" },
        { value: "mill", label: "Old mill", description: "Crowded at night" },
        { value: "marsh", label: "São Tomé marsh", description: "Warm" },
        { value: "reed", label: "Reed bank", description: "Good for naps" },
      ]}
    />
  );
}
