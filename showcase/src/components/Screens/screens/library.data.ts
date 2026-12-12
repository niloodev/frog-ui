import type { Tone } from "@niloodev/frog-ui";

import type { ArtName } from "../../Sprite";

export type Kind = "Series" | "Film" | "Podcast";
export type Status = "Watching" | "Backlog" | "Finished";

export interface Title {
  name: string;
  /** Tapes added by hand have none. */
  art?: ArtName;
  kind: Kind;
  status: Status;
  year: number;
  seen: number;
  total: number;
  unit: string;
  rating: number;
  /** When it was last played. */
  last?: string;
  /** What is wrong with the tape itself. */
  tape?: string;
}

export const KINDS: Kind[] = ["Series", "Film", "Podcast"];

export const KIND_TONES: Record<Kind, Tone> = {
  Series: "success",
  Film: "info",
  Podcast: "highlight",
};

export const STATUS_TONES: Record<Status, Tone> = {
  Watching: "success",
  Backlog: "warning",
  Finished: "info",
};

export const TITLES: Title[] = [
  {
    name: "Signal Lost",
    art: "signal",
    kind: "Series",
    status: "Watching",
    year: 2024,
    seen: 6,
    total: 10,
    unit: "eps",
    rating: 5,
    last: "Last night, until 2 am",
    tape: "Chewed at episode 3",
  },
  {
    name: "Night Shift Diner",
    art: "diner",
    kind: "Series",
    status: "Watching",
    year: 2022,
    seen: 14,
    total: 24,
    unit: "eps",
    rating: 4,
    last: "Sunday, with fries",
    tape: "Smells of onions",
  },
  {
    name: "Low Tide Radio",
    art: "radio",
    kind: "Podcast",
    status: "Watching",
    year: 2021,
    seen: 87,
    total: 112,
    unit: "eps",
    rating: 4,
    last: "On the bus, this morning",
    tape: "Side B hums",
  },
  {
    name: "Kelp",
    art: "kelp",
    kind: "Film",
    status: "Finished",
    year: 2019,
    seen: 104,
    total: 104,
    unit: "min",
    rating: 5,
    last: "In March, with the lights off",
    tape: "Salt on the label",
  },
  {
    name: "The Last Arcade",
    art: "arcade",
    kind: "Film",
    status: "Finished",
    year: 2023,
    seen: 98,
    total: 98,
    unit: "min",
    rating: 3,
    last: "Twice, the same evening",
    tape: "Rewound by hand",
  },
  {
    name: "Copper Wires",
    art: "wires",
    kind: "Series",
    status: "Backlog",
    year: 2025,
    seen: 0,
    total: 8,
    unit: "eps",
    rating: 0,
    tape: "Still in the wrapper",
  },
  {
    name: "Frogs at Dawn",
    art: "dawn",
    kind: "Podcast",
    status: "Backlog",
    year: 2020,
    seen: 0,
    total: 40,
    unit: "eps",
    rating: 0,
    tape: "A gift from Bea",
  },
  {
    name: "Orbit Laundry",
    art: "laundry",
    kind: "Film",
    status: "Backlog",
    year: 2018,
    seen: 0,
    total: 121,
    unit: "min",
    rating: 0,
    tape: "Label in pencil",
  },
];
