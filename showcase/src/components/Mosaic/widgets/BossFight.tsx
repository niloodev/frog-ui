import { Alert, Button, Card, ProgressBar, Rating } from "@niloodev/frog-ui";
import { useState } from "react";

const BOSS = 120;
const HEARTS = 5;

export function BossFight() {
  const [boss, setBoss] = useState(84);
  const [hearts, setHearts] = useState(3);
  const [turn, setTurn] = useState("The Bog King yawns. Your move.");

  const attack = () => {
    const hit = 9 + Math.floor(Math.random() * 14);
    const left = Math.max(0, boss - hit);
    const hurt = left > 0 && Math.random() < 0.45;
    setBoss(left);
    if (hurt) setHearts(Math.max(0, hearts - 1));
    setTurn(
      left === 0
        ? "The Bog King sinks. The pond is yours."
        : `You hit for ${hit}.${hurt ? " He slaps you back." : " He misses."}`,
    );
  };

  const heal = () => {
    setHearts(Math.min(HEARTS, hearts + 1));
    setTurn("You eat a fly. It helps.");
  };

  const restart = () => {
    setBoss(BOSS);
    setHearts(HEARTS);
    setTurn("Round two. He looks angrier.");
  };

  const over = boss === 0 || hearts === 0;

  return (
    <Card title="Boss fight" tone={boss === 0 ? "success" : "danger"}>
      <div className="show-stack">
        <ProgressBar
          label="The Bog King"
          tone="danger"
          size="lg"
          segments={15}
          value={boss}
          max={BOSS}
          valueText={`${boss} / ${BOSS} HP`}
        />
        <div className="show-spread">
          <span>You</span>
          <Rating
            label="Your hearts"
            shape="heart"
            max={HEARTS}
            value={hearts}
            readOnly
          />
        </div>
        <Alert
          className="show-boss__talk"
          tone={boss === 0 ? "success" : over ? "danger" : "info"}
        >
          {hearts === 0 ? "You croaked. It happens to every frog." : turn}
        </Alert>
        <div className="show-row">
          {over ? (
            <Button size="lg" lettering="pixel" onClick={restart}>
              Play again
            </Button>
          ) : (
            <>
              <Button
                variant="danger"
                size="lg"
                lettering="pixel"
                onClick={attack}
              >
                Attack
              </Button>
              <Button
                variant="secondary"
                size="lg"
                lettering="pixel"
                disabled={hearts === HEARTS}
                onClick={heal}
              >
                Eat a fly
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}
