import { DataTable, Stack, StatusDot, Text, toast } from "@niloodev/frog-ui";
import { useMemo } from "react";

export function Example() {
  return (
    <DataTable
      selectable
      caption="Frogs"
      rows={[
        { id: "1", name: "Ines", pond: "Old mill", weight: 31 },
        { id: "2", name: "Otto", pond: "North reeds", weight: 44 },
        { id: "3", name: "Bea", pond: "Station", weight: 27 },
      ]}
      rowId={(frog) => frog.id}
      defaultSelected={["2"]}
      defaultSort={{ id: "weight", direction: "descending" }}
      columns={[
        { id: "name", label: "Name", value: (frog) => frog.name },
        {
          id: "pond",
          label: "Pond",
          value: (frog) => frog.pond,
          sortable: true,
        },
        {
          id: "weight",
          label: "Grams",
          value: (frog) => frog.weight,
          sortable: true,
          align: "end",
        },
      ]}
    />
  );
}

const GENRES = {
  Puzzle: "#a06bff",
  Racing: "#e0a43a",
  Adventure: "#5fb4ff",
} as const;

const GAMES = [
  { id: "1", title: "Hollow Pond", genre: "Puzzle", hours: 41 },
  {
    id: "2",
    title: "Low Tide, the Director's Cut",
    genre: "Racing",
    hours: 12,
  },
  { id: "3", title: "Kelp", genre: "Adventure", hours: 7 },
] as const;

export function OpensRows() {
  return (
    <div style={{ width: "100%", maxWidth: "30rem" }}>
      <DataTable
        caption="Games"
        rows={GAMES}
        rowId={(game) => game.id}
        onRowOpen={(game) => toast(`Opening ${game.title}`)}
        rowColor={(game) => GENRES[game.genre]}
        columns={[
          {
            id: "title",
            label: "Title",
            value: (game) => game.title,
            overflow: "truncate",
            width: "6rem",
          },
          { id: "genre", label: "Genre", value: (game) => game.genre },
          {
            id: "hours",
            label: "Hours",
            value: (game) => game.hours,
            align: "end",
          },
        ]}
      />
    </div>
  );
}

export function Virtual() {
  const frogs = useMemo(
    () =>
      Array.from({ length: 20_000 }, (_, index) => ({
        id: `${index}`,
        name: `Frog ${index + 1}`,
        pond: ["Old mill", "North reeds", "Station"][index % 3]!,
        awake: index % 3 !== 0,
        weight: 18 + ((index * 37) % 61),
      })),
    [],
  );

  return (
    <Stack gap={3}>
      <Text size="sm">20,000 rows. Only the ones in sight are drawn.</Text>
      <DataTable
        virtual
        selectable
        size="sm"
        maxHeight="28rem"
        caption="Every frog of the pond"
        rows={frogs}
        rowId={(frog) => frog.id}
        columns={[
          {
            id: "name",
            label: "Name",
            value: (frog) => frog.name,
            sortable: true,
          },
          {
            id: "pond",
            label: "Pond",
            value: (frog) => frog.pond,
            sortable: true,
          },
          {
            id: "awake",
            label: "Status",
            value: (frog) => frog.awake,
            render: (frog) => (
              <StatusDot tone={frog.awake ? "success" : "neutral"}>
                {frog.awake ? "Awake" : "Asleep"}
              </StatusDot>
            ),
          },
          {
            id: "weight",
            label: "Grams",
            value: (frog) => frog.weight,
            sortable: true,
            align: "end",
          },
        ]}
      />
    </Stack>
  );
}
