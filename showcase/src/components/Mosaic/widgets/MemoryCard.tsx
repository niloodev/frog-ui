import {
  Alert,
  Button,
  Card,
  ProgressBar,
  Text,
  TrashIcon,
} from "@niloodev/frog-ui";
import type { Tone } from "@niloodev/frog-ui";
import { useRef, useState } from "react";

import { Sprite } from "../../Sprite";
import type { ArtName } from "../../Sprite";

interface Save {
  id: string;
  title: string;
  blocks: number;
  played: string;
  tone: Tone;
  art: ArtName;
}

const BLOCKS = 15;

const SAVES: Save[] = [
  {
    id: "lily",
    art: "lily",
    title: "Lily Pad Tactics",
    blocks: 3,
    played: "41 hours",
    tone: "success",
  },
  {
    id: "moth",
    art: "moth",
    title: "Moth Racer",
    blocks: 1,
    played: "6 hours",
    tone: "warning",
  },
  {
    id: "choir",
    art: "choir",
    title: "Swamp Choir",
    blocks: 2,
    played: "12 hours",
    tone: "highlight",
  },
  {
    id: "well",
    art: "well",
    title: "The Deep Well",
    blocks: 4,
    played: "88 hours",
    tone: "info",
  },
];

export function MemoryCard() {
  const blocksRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLButtonElement>(null);
  const [saves, setSaves] = useState(SAVES);
  const [before, setBefore] = useState<Save[]>();
  const [selectedId, setSelectedId] = useState(SAVES[0]!.id);
  const selected = saves.find((save) => save.id === selectedId) ?? saves[0];
  const used = saves.reduce((total, save) => total + save.blocks, 0);

  const focusNext = () =>
    requestAnimationFrame(() => {
      const target =
        blocksRef.current?.querySelector<HTMLElement>("button") ??
        restoreRef.current;
      target?.focus();
    });

  const remove = (save: Save) => {
    setBefore(saves);
    setSaves(saves.filter((item) => item !== save));
    focusNext();
  };

  const undo = () => {
    if (before) setSaves(before);
    setBefore(undefined);
    focusNext();
  };

  const restore = () => {
    setBefore(undefined);
    setSaves(SAVES);
    focusNext();
  };

  return (
    <Card
      className="show-memory"
      title="Memory card"
      description={selected && "Pick a save to see it."}
      action={
        before && (
          <Button size="sm" variant="secondary" onClick={undo}>
            Undo
          </Button>
        )
      }
    >
      <div className="show-stack">
        <div ref={blocksRef} className="show-blocks">
          {saves.map((save) => (
            <button
              key={save.id}
              type="button"
              className={`show-blocks__save frog-tone-${save.tone}`}
              style={{ gridColumn: `span ${save.blocks}` }}
              aria-pressed={save === selected}
              onClick={() => setSelectedId(save.id)}
            >
              <Sprite name={save.art} />
              <span className="frog-sr-only">{save.title}</span>
            </button>
          ))}
          {Array.from({ length: BLOCKS - used }, (_, index) => (
            <span
              key={index}
              className="show-blocks__free"
              aria-hidden="true"
            />
          ))}
        </div>
        <ProgressBar
          label="Space used"
          segments={BLOCKS}
          value={used}
          max={BLOCKS}
          valueText={`${used} of ${BLOCKS} blocks`}
        />
        {selected ? (
          <div className="show-spread">
            <div>
              <h4 className="show-title">{selected.title}</h4>
              <Text size="sm">Played for {selected.played}</Text>
            </div>
            <Button
              size="sm"
              variant="danger"
              icon={<TrashIcon />}
              onClick={() => remove(selected)}
            >
              Delete
            </Button>
          </div>
        ) : (
          <Alert
            tone="info"
            title="This card is empty"
            action={
              <Button
                ref={restoreRef}
                size="sm"
                variant="secondary"
                onClick={restore}
              >
                Restore saves
              </Button>
            }
          >
            Good thing it is only a demo.
          </Alert>
        )}
      </div>
    </Card>
  );
}
