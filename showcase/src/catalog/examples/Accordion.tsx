import { Accordion } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Accordion
      defaultValue={["saves"]}
      items={[
        {
          id: "saves",
          title: "Where do my saves go?",
          content:
            "They stay on this machine, in a folder you can open. Copy it to a disk and it goes with you.",
        },
        {
          id: "night",
          title: "Why is it open at night?",
          content: "Most frogs are.",
        },
        {
          id: "heron",
          title: "Is the heron friendly?",
          content: "From far away.",
        },
        {
          id: "leave",
          title: "Can I leave the pond?",
          content: "Whenever you want. Your lily pad waits a week.",
        },
      ]}
    />
  );
}
