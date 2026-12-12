import { RadioGroup } from "@niloodev/frog-ui";

export function Example() {
  return (
    <RadioGroup
      label="Difficulty"
      defaultValue="calm"
      options={[
        { value: "calm", label: "Calm" },
        { value: "wild", label: "Wild" },
        { value: "heron", label: "Heron, after level 9", disabled: true },
      ]}
    />
  );
}

export function Cards() {
  return (
    <RadioGroup
      variant="cards"
      label="Save location"
      defaultValue="here"
      options={[
        {
          value: "here",
          label: "This machine",
          description: "Nothing leaves your disk.",
        },
        {
          value: "cloud",
          label: "The cloud",
          description: "Follows you, and needs an account.",
        },
      ]}
    />
  );
}
