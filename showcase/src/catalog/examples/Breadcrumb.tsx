import { Breadcrumb, Heading, Text, Window } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Window title="saves: ~/pond">
      <Breadcrumb
        items={[
          { label: "Pond", href: "#/" },
          { label: "Saves", href: "#/components" },
          { label: "Slot 1" },
        ]}
      />
      <Heading level={3} size="lg">
        Slot 1
      </Heading>
      <Text>Saved last night, 41 hours in.</Text>
    </Window>
  );
}

export function LongWay() {
  return (
    <Breadcrumb
      label="A long way"
      max={3}
      items={[
        { label: "Pond", href: "#/" },
        { label: "North", href: "#/components" },
        { label: "Reeds", href: "#/components" },
        { label: "Saves", href: "#/components" },
        { label: "Slot 1" },
      ]}
    />
  );
}
