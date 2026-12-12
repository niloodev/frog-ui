import type { TerminalLine } from "@niloodev/frog-ui";
import { useEffect, useState } from "react";

import { Columns } from "../../Columns";

const TICK = 1600;
const HISTORY = 12;

const EVENTS = [
  ["success", "pond-01 answered in 12 ms"],
  ["output", "backup of saves.db finished, 48 MB"],
  ["warning", "mill-02 is using 81% of its memory"],
  ["output", "cleaned 214 old sessions"],
  ["success", "moon-03 is back after 4 s"],
  ["error", "mail queue refused one message, trying again"],
] as const;

const MORNING = [
  ["output", "16:31:20", "heron alarm switched off"],
  ["success", "16:31:22", "no herons, for now"],
  ["output", "16:40:05", "pond-01 kernel updated"],
  ["output", "16:52:11", "mill-02 fan cleaned by hand"],
  ["output", "16:58:40", "moon-03 joined, 3 machines now"],
  ["success", "16:59:02", "all ponds in sync"],
  ["output", "17:06:15", "certificate renewed for 90 days"],
  ["warning", "17:12:09", "pond-01 answered in 840 ms"],
  ["output", "17:12:30", "moved 2 heavy jobs to moon-03"],
  ["success", "17:13:04", "pond-01 back to 14 ms"],
  ["output", "17:31:47", "someone ran ribbit on mill-02"],
  ["success", "17:31:48", "mill-02 says ribbit"],
  ["output", "17:40:03", "version 4.2 copied to 3 machines"],
  ["success", "17:40:31", "every check passed"],
  ["output", "17:48:12", "moon-03 asked for more memory"],
  ["success", "17:48:13", "moon-03 got 2 GB"],
  ["error", "17:51:44", "pond-01 stopped answering"],
  ["output", "17:51:49", "412 sessions moved to mill-02"],
  ["warning", "17:56:20", "mill-02 is carrying two ponds"],
  ["output", "17:59:58", "pond-01 logs saved, 3 MB"],
] as const;

interface Sample {
  cpu: number[];
  memory: number[];
  requests: number[];
  log: TerminalLine[];
  step: number;
}

const at = (time: string, text: string) => (
  <Columns lead={time} text={text} width={8} />
);

const start: Sample = {
  cpu: [22, 31, 28, 40, 36, 44, 39, 47, 41, 35, 38, 42],
  memory: [52, 53, 53, 55, 56, 56, 58, 57, 59, 60, 60, 61],
  requests: [310, 280, 340, 360, 330, 390, 420, 400, 380, 410, 450, 430],
  log: [
    { id: 1, kind: "command", content: "pond watch --all" },
    { id: 2, kind: "dim", content: "watching pond-01, mill-02 and moon-03" },
    ...MORNING.map(([kind, time, text], index): TerminalLine => ({
      id: index + 100,
      kind,
      content: at(time, text),
    })),
    {
      id: 3,
      kind: "output",
      content: at("18:02:10", "pond-01 restarted on purpose"),
    },
    {
      id: 4,
      kind: "success",
      content: at("18:02:14", "pond-01 is up, version 4.2"),
    },
    {
      id: 5,
      kind: "output",
      content: at("18:03:37", "412 sessions moved back"),
    },
    {
      id: 6,
      kind: "warning",
      content: at("18:05:02", "mill-02 disk passed 84%"),
    },
    {
      id: 7,
      kind: "output",
      content: at("18:05:20", "night backup set for 02:00"),
    },
  ],
  step: 0,
};

const near = (value: number, spread: number, low: number, high: number) =>
  Math.round(
    Math.min(high, Math.max(low, value + (Math.random() - 0.5) * spread)),
  );

const timeOf = (step: number) => {
  const seconds = 18 * 3600 + 6 * 60 + step * 7;
  return [seconds / 3600, (seconds / 60) % 60, seconds % 60]
    .map((part) => String(Math.floor(part)).padStart(2, "0"))
    .join(":");
};

const push = (list: number[], value: number) => [
  ...list.slice(1 - HISTORY),
  value,
];

export function useMonitor() {
  const [running, setRunning] = useState(true);
  const [sample, setSample] = useState(start);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSample((current) => {
        const [kind, content] = EVENTS[current.step % EVENTS.length]!;
        return {
          cpu: push(current.cpu, near(current.cpu.at(-1)!, 22, 12, 88)),
          memory: push(current.memory, near(current.memory.at(-1)!, 6, 48, 82)),
          requests: push(
            current.requests,
            near(current.requests.at(-1)!, 90, 180, 640),
          ),
          log: [
            ...current.log.slice(-30),
            {
              id: current.step + 10,
              kind,
              content: at(timeOf(current.step), content),
            },
          ],
          step: current.step + 1,
        };
      });
    }, TICK);
    return () => clearInterval(timer);
  }, [running]);

  return { ...sample, running, toggle: () => setRunning(!running) };
}
