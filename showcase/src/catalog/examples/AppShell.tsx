import {
  AppShell,
  FolderIcon,
  InboxIcon,
  InfoRow,
  LogOutIcon,
  Logo,
  SectionHead,
  SettingsIcon,
  Sidebar,
  Topbar,
  UserMenu,
} from "@niloodev/frog-ui";
import { useState } from "react";

export function Example() {
  const [place, setPlace] = useState("Inbox");
  const letters = {
    Inbox: [
      { from: "Heron", about: "About last night", at: "08:12" },
      { from: "Toad", about: "Your save is ready", at: "07:40" },
      { from: "Newt", about: "Rain at noon", at: "Mon" },
    ],
    Saves: [{ from: "Slot 1", about: "41 hours in", at: "Sun" }],
  }[place as "Inbox" | "Saves"];

  return (
    <AppShell
      brand={<Logo name="POND" size="sm" />}
      title={`~/${place.toLowerCase()}`}
      footer="Made beside a pond."
      actions={
        <UserMenu
          compact
          name="Ines Prado"
          align="end"
          items={[
            { label: "Settings", icon: <SettingsIcon /> },
            { label: "Sign out", icon: <LogOutIcon /> },
          ]}
        />
      }
      sidebar={
        <Sidebar
          label="Places"
          activeId={place}
          onSelect={setPlace}
          sections={[
            {
              items: [
                { id: "Inbox", label: "Inbox", icon: <InboxIcon />, count: 3 },
                { id: "Saves", label: "Saves", icon: <FolderIcon />, count: 1 },
              ],
            },
          ]}
        />
      }
    >
      <SectionHead title={place} count={letters.length} />
      {letters.map(({ from, about, at }) => (
        <InfoRow
          key={from}
          variant="plain"
          label={from}
          value={about}
          note={at}
        />
      ))}
    </AppShell>
  );
}

export function Preview() {
  const [place, setPlace] = useState("Inbox");
  const letters = {
    Inbox: [
      { from: "Heron", about: "About last night", at: "08:12" },
      { from: "Toad", about: "Your save is ready", at: "07:40" },
      { from: "Newt", about: "Rain at noon", at: "Mon" },
    ],
    Saves: [{ from: "Slot 1", about: "41 hours in", at: "Sun" }],
  }[place as "Inbox" | "Saves"];

  return (
    <div className="show-shell-still">
      <Topbar
        title={`~/${place.toLowerCase()}`}
        brand={<Logo name="POND" size="sm" />}
      >
        <UserMenu
          compact
          name="Ines Prado"
          align="end"
          items={[
            { label: "Settings", icon: <SettingsIcon /> },
            { label: "Sign out", icon: <LogOutIcon /> },
          ]}
        />
      </Topbar>
      <div className="show-shell-still__body">
        <Sidebar
          label="Places"
          activeId={place}
          onSelect={setPlace}
          sections={[
            {
              items: [
                { id: "Inbox", label: "Inbox", icon: <InboxIcon />, count: 3 },
                { id: "Saves", label: "Saves", icon: <FolderIcon />, count: 1 },
              ],
            },
          ]}
        />
        <div className="show-shell-still__page">
          <SectionHead title={place} count={letters.length} />
          {letters.map(({ from, about, at }) => (
            <InfoRow
              key={from}
              variant="plain"
              label={from}
              value={about}
              note={at}
            />
          ))}
        </div>
      </div>
      <div className="show-shell-still__foot">Made beside a pond.</div>
    </div>
  );
}
