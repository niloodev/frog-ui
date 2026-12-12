import { Heading, Text, Window } from "@niloodev/frog-ui";

import { Shell } from "../Shell";
import {
  BossFight,
  Crew,
  JoinForm,
  MemoryCard,
  NextUp,
  Player,
  RoomControls,
  Week,
} from "./widgets";

export function Mosaic() {
  return (
    <section className="show-mosaic" aria-labelledby="mosaic">
      <header className="show-mosaic__head">
        <Heading id="mosaic" size="lg">
          Go ahead, press things
        </Heading>
        <Text className="show-balance">
          Everything here works, and it is all{" "}
          <span className="show-nowrap">frog-ui</span>.
        </Text>
      </header>
      <div className="show-mosaic__column">
        <Player />
        <MemoryCard />
      </div>
      <div className="show-mosaic__column">
        <RoomControls />
        <BossFight />
        <NextUp />
        <Week />
      </div>
      <div className="show-mosaic__column">
        <JoinForm />
        <Crew />
        <Window title="frog: ~/pond" flush className="show-mosaic__shell">
          <Shell />
        </Window>
      </div>
    </section>
  );
}
