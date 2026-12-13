const NAMES = [
  "signal-lost",
  "night-shift",
  "low-tide",
  "kelp",
  "last-arcade",
  "moss-garden",
  "orbit-9",
  "paper-fox",
  "rain-room",
  "tin-heron",
];
const OWNERS = ["Ines", "Otto", "Ines", "Bea", "Ines", "Otto", "Bea"];

export const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(
  " ",
);

export const PLACES = ["series", "films", "podcasts", "books"] as const;
export type Place = (typeof PLACES)[number];

/** How many saves each folder has. */
const COUNTS: Record<Place, number> = {
  series: 23,
  films: 17,
  podcasts: 11,
  books: 5,
};

/** The usual hours of each month, for each kind of thing. */
const HABITS: Record<Place, number[]> = {
  series: [9, 8, 8, 7, 6, 5, 5, 6, 8, 10, 12, 14],
  films: [7, 7, 5, 4, 4, 3, 6, 8, 5, 4, 5, 8],
  podcasts: [2, 2, 3, 4, 5, 6, 7, 7, 6, 5, 4, 3],
  books: [1, 1, 1, 2, 2, 4, 5, 3, 2, 1, 1, 2],
};

export interface SaveFile {
  id: string;
  name: string;
  place: Place;
  owner: string;
  hours: number[];
  size: number;
  saved: Date;
}

/** Always the same numbers, so the page looks the same for everyone. */
function dice(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
}

const roll = dice(42);
const TODAY = new Date(2026, 11, 12).getTime();
const DAY = 24 * 60 * 60 * 1000;

export const SAVES: SaveFile[] = PLACES.flatMap((place) =>
  Array.from({ length: COUNTS[place] }, () => {
    const appetite = 0.3 + roll() * 1.6;
    const start = Math.floor(roll() * 6);
    return {
      place,
      owner: OWNERS[Math.floor(roll() * OWNERS.length)]!,
      hours: HABITS[place].map((usual, month) =>
        month < start
          ? 0
          : Math.max(0, Math.round(usual * appetite + (roll() - 0.5) * 6)),
      ),
      size: 8 + Math.floor(roll() * 220),
      saved: new Date(TODAY - Math.floor(roll() * 300) * DAY),
    };
  }),
).map((save, index) => ({
  ...save,
  id: `save-${index + 1}`,
  name: `${NAMES[(index * 7) % NAMES.length]}-${1 + Math.floor(index / NAMES.length)}.sav`,
}));

export const totalHours = ({ hours }: SaveFile) =>
  hours.reduce((sum, hour) => sum + hour, 0);

export const PLACE_LABELS: Record<Place, string> = {
  series: "Series",
  films: "Films",
  podcasts: "Podcasts",
  books: "Books",
};

/** The same color for a folder everywhere it shows up. */
export const PLACE_TONES = {
  series: "success",
  films: "highlight",
  podcasts: "warning",
  books: "info",
} as const;
