import type { Tone } from "@niloodev/frog-ui";

import type { ArtName } from "../../Sprite";

export type Kind = "Series" | "Film" | "Podcast";
export type Status = "Watching" | "Backlog" | "Finished";

export interface Title {
  name: string;
  art: ArtName;
  kind: Kind;
  status: Status;
  year: number;
  seen: number;
  total: number;
  unit: string;
  rating: number;
}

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
  },
];
