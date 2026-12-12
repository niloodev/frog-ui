import {
  Badge,
  Card,
  IconButton,
  PlayIcon,
  Slider,
  Text,
} from "@niloodev/frog-ui";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

import { PauseIcon, SkipIcon } from "../../icons";

const TRACKS = [
  { title: "Puddle Jumper", artist: "The Cold Boots", seconds: 214 },
  { title: "Save State", artist: "Mono Lake", seconds: 187 },
  { title: "Night Bus to Osaka", artist: "Kiosk", seconds: 256 },
];

const BARS = 26;

const SPECTRUM = Array.from({ length: BARS }, (_, index) => {
  const pitch = index / (BARS - 1);
  const grain = Math.abs(Math.sin(index * 12.9898) * 43758.5453) % 1;
  const curve = 0.95 * Math.exp(-1.5 * pitch) + 0.26 * Math.sin(pitch * 7) ** 2;
  return {
    "--show-peak": Math.min(1, curve * (0.72 + grain * 0.5) + 0.08),
    "--show-beat": `${620 + Math.round(grain * 760)}ms`,
    animationDelay: `-${Math.round(grain * 1900)}ms`,
  } as CSSProperties;
});

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export function Player() {
  const [index, setIndex] = useState(0);
  const [second, setSecond] = useState(48);
  const [playing, setPlaying] = useState(false);
  const track = TRACKS[index]!;

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => setSecond((current) => (current + 1) % track.seconds),
      1000,
    );
    return () => clearInterval(timer);
  }, [playing, track.seconds]);

  const skip = () => {
    setIndex((index + 1) % TRACKS.length);
    setSecond(0);
  };

  return (
    <Card tone="accent" className="show-player">
      <div className="show-player__screen" data-playing={playing || undefined}>
        {SPECTRUM.map((bar, index) => (
          <span key={index} style={bar} />
        ))}
      </div>
      <div className="show-spread">
        <div>
          <h3 className="show-title">{track.title}</h3>
          <Text size="sm">{track.artist}</Text>
        </div>
        <Badge tone={playing ? "accent" : "neutral"}>
          {playing ? "On air" : "Paused"}
        </Badge>
      </div>
      <Slider
        aria-label="Position"
        max={track.seconds - 1}
        value={second}
        onValueChange={setSecond}
      />
      <div className="show-spread">
        <Text size="xs">
          {clock(second)} of {clock(track.seconds)}
        </Text>
        <div className="show-row">
          <IconButton
            label={playing ? "Pause" : "Play"}
            icon={playing ? <PauseIcon /> : <PlayIcon />}
            variant="solid"
            size="lg"
            onClick={() => setPlaying(!playing)}
          />
          <IconButton
            label="Next track"
            icon={<SkipIcon />}
            variant="outline"
            size="lg"
            onClick={skip}
          />
        </div>
      </div>
    </Card>
  );
}
