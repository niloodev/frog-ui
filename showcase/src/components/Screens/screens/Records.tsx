import {
  BarChart,
  Button,
  Card,
  DataTable,
  DescriptionList,
  DonutChart,
  EmptyState,
  FolderIcon,
  FrogMark,
  LineChart,
  Sparkline,
  toast,
  TrashIcon,
  TreeView,
} from "@niloodev/frog-ui";
import type { DataColumn, TreeItem } from "@niloodev/frog-ui";
import { useState } from "react";

import {
  MONTHS,
  PLACE_LABELS,
  PLACE_TONES,
  PLACES,
  SAVES,
  totalHours,
} from "./records.data";
import type { Place, SaveFile } from "./records.data";

const COLUMNS: DataColumn<SaveFile>[] = [
  { id: "name", label: "Save", value: ({ name }) => name, sortable: true },
  {
    id: "hours",
    label: "Hours",
    value: totalHours,
    sortable: true,
    align: "end",
    width: "6rem",
  },
  {
    id: "owner",
    label: "Owner",
    value: ({ owner }) => owner,
    sortable: true,
    width: "6rem",
  },
  {
    id: "trend",
    label: "This year",
    render: (save) => (
      <Sparkline
        label={`Hours by month, ${save.name}`}
        tone={PLACE_TONES[save.place]}
        values={save.hours}
      />
    ),
  },
  {
    id: "size",
    label: "Size",
    value: ({ size }) => size,
    render: ({ size }) => `${size} MB`,
    sortable: true,
    align: "end",
    width: "6rem",
  },
  {
    id: "saved",
    label: "Last saved",
    value: ({ saved }) => saved,
    render: ({ saved }) =>
      saved.toLocaleDateString("en", { day: "numeric", month: "short" }),
    sortable: true,
    align: "end",
    width: "7rem",
  },
];

const OWNERS = ["Ines", "Otto", "Bea"];

const sumByMonth = (saves: SaveFile[]) =>
  MONTHS.map((_, month) =>
    saves.reduce((sum, { hours }) => sum + hours[month]!, 0),
  );

export function Records() {
  const [saves, setSaves] = useState(SAVES);
  const [chosen, setChosen] = useState<string[]>([]);
  const [folder, setFolder] = useState("all");
  const here = saves.filter(
    ({ place }) => folder === "all" || place === folder,
  );
  const size = here.reduce((sum, save) => sum + save.size, 0);
  const longest = here.toSorted((a, b) => totalHours(b) - totalHours(a))[0];

  const folders: TreeItem[] = [
    {
      id: "all",
      label: "records",
      note: saves.length,
      children: PLACES.map((place) => ({
        id: place,
        label: place,
        note: saves.filter((save) => save.place === place).length,
        icon: <FolderIcon className={`frog-tone-${PLACE_TONES[place]}`} />,
      })),
    },
  ];

  const remove = () => {
    const gone = new Set(chosen);
    setSaves(saves.filter(({ id }) => !gone.has(id)));
    setChosen([]);
    toast({
      title: `${gone.size} ${gone.size === 1 ? "save" : "saves"} gone`,
      action: {
        label: "Undo",
        onClick: () =>
          setSaves((current) => {
            const kept = new Set([...current.map(({ id }) => id), ...gone]);
            return SAVES.filter(({ id }) => kept.has(id));
          }),
      },
    });
  };

  return (
    <div className="show-records">
      <aside className="show-records__side" aria-label="Folders">
        <TreeView
          label="Folders"
          items={folders}
          defaultExpanded={["all"]}
          selected={folder}
          onSelect={(id) => {
            setFolder(id);
            setChosen([]);
          }}
        />
        <DescriptionList
          divided
          className="show-records__facts"
          items={[
            { label: "Saves", value: here.length },
            {
              label: "Room",
              value: size ? `${(size / 1024).toFixed(1)} GB` : "Empty",
            },
            { label: "Longest", value: longest?.name ?? "None" },
          ]}
        />
      </aside>
      <div className="show-records__main">
        <div className="show-records__charts">
          <Card key={`line ${folder}`}>
            <LineChart
              labels={{ empty: "Nothing left to draw" }}
              title="Hours by month"
              area={folder !== "all"}
              categories={MONTHS}
              height="12rem"
              formatValue={(hours) => `${hours.toLocaleString("en")} h`}
              series={
                here.length === 0
                  ? []
                  : (folder === "all" ? PLACES : [folder as Place]).map(
                      (place) => ({
                        label: PLACE_LABELS[place],
                        tone: PLACE_TONES[place],
                        values: sumByMonth(
                          here.filter((save) => save.place === place),
                        ),
                      }),
                    )
              }
            />
          </Card>
          <Card key={`part ${folder}`}>
            {folder === "all" ? (
              <DonutChart
                labels={{ empty: "Nothing left to draw" }}
                title="Hours by folder"
                totalLabel="hours"
                formatValue={(hours) => `${hours.toLocaleString("en")} h`}
                valueLabel="Hours"
                parts={PLACES.map((place) => ({
                  label: PLACE_LABELS[place],
                  tone: PLACE_TONES[place],
                  value: here
                    .filter((save) => save.place === place)
                    .reduce((sum, save) => sum + totalHours(save), 0),
                }))}
              />
            ) : (
              <BarChart
                showValues
                labels={{ empty: "Nothing left to draw" }}
                height="11rem"
                direction="row"
                title="Who plays"
                formatValue={(hours) => `${hours} h`}
                categories={OWNERS}
                series={
                  here.length === 0
                    ? []
                    : [
                        {
                          label: "Hours",
                          tone: PLACE_TONES[folder as Place],
                          values: OWNERS.map((owner) =>
                            here
                              .filter((save) => save.owner === owner)
                              .reduce((sum, save) => sum + totalHours(save), 0),
                          ),
                        },
                      ]
                }
              />
            )}
          </Card>
        </div>
        <DataTable
          key={folder}
          selectable
          hideCaption
          caption={folder === "all" ? "All saves" : `Saves in ${folder}`}
          columns={COLUMNS}
          rows={here}
          rowId={({ id }) => id}
          pageSize={10}
          defaultSort={{ id: "hours", direction: "descending" }}
          selected={chosen}
          onSelectedChange={setChosen}
          actions={
            <Button
              size="sm"
              variant="danger"
              icon={<TrashIcon />}
              onClick={remove}
            >
              Remove
            </Button>
          }
          empty={
            <EmptyState
              title="Nothing left here"
              titleLevel={4}
              art={<FrogMark size={48} asleep />}
            >
              The frog went back to sleep.
            </EmptyState>
          }
        />
      </div>
    </div>
  );
}
