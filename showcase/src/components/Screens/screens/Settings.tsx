import {
  Avatar,
  AvatarUpload,
  Button,
  Calendar,
  Card,
  ColorPicker,
  Combobox,
  CopyField,
  DatePicker,
  FileUpload,
  ImageCropper,
  InfoRow,
  Input,
  MultiSelect,
  NumberInput,
  PasswordInput,
  PinInput,
  RadioGroup,
  SectionHead,
  StatusDot,
  Switch,
  Tag,
  TagInput,
  Text,
  Textarea,
} from "@niloodev/frog-ui";
import type { CSSProperties } from "react";

import { useSettings } from "./Settings.hook";

const COLORS = [
  "#5cc8e8",
  "#4ee98a",
  "#f5c451",
  "#ff8a4c",
  "#ff6b6b",
  "#e16bd0",
  "#4d8bff",
];

const PONDS = [
  { value: "north", label: "North pond", description: "Quiet, cold" },
  { value: "mill", label: "Old mill", description: "Crowded at night" },
  { value: "marsh", label: "São Tomé marsh", description: "Warm" },
  { value: "reed", label: "Reed bank", description: "Good for naps" },
  { value: "moon", label: "Moon lake", description: "Closed", disabled: true },
];

const writeNap = (day: string) =>
  new Intl.DateTimeFormat("en", {
    year:
      Number(day.slice(0, 4)) === new Date().getFullYear()
        ? undefined
        : "numeric",
    weekday: "short",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${day}T00:00:00Z`));

const writeBirth = (day: string) =>
  new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${day}T00:00:00Z`),
  );

export function Settings() {
  const { frog, set, ...settings } = useSettings();
  const home = PONDS.find((pond) => pond.value === frog.home);
  const homeName = home?.label ?? "Somewhere wet";
  const nap = frog.nap ? writeNap(frog.nap) : "Whenever";

  return (
    <form
      className="show-panel show-settings"
      noValidate
      onSubmit={settings.save}
      onReset={settings.reset}
      onChange={settings.touch}
    >
      <div className="show-settings__strip" aria-hidden="true">
        <Avatar
          decorative
          tone="info"
          name={frog.name || "?"}
          src={settings.photo}
        />
        <div>
          <span className="show-title">{frog.name || "Nobody yet"}</span>
          <span>
            {homeName}, {frog.flies ?? 0} flies, {nap}
          </span>
        </div>
      </div>
      <div className="show-settings__columns">
        <section className="show-stack">
          <SectionHead level={3} title="You" />
          <AvatarUpload
            label="Picture"
            person={frog.name || "?"}
            tone="info"
            onFileChange={settings.setPhoto}
            name="picture"
            maxSize={2 * 1024 * 1024}
            hint="PNG or JPG, up to 2 MB"
          />
          <Input
            label="Name"
            name="name"
            value={frog.name}
            onValueChange={set("name")}
          />
          <Textarea
            label="About"
            name="about"
            rows={3}
            showCount
            maxLength={120}
            value={frog.about}
            onValueChange={set("about")}
          />
          <ColorPicker
            label="Your color"
            name="color"
            swatches={COLORS}
            value={frog.color}
            onValueChange={set("color")}
          />
          <DatePicker
            label="Born"
            name="born"
            value={frog.born}
            onValueChange={set("born")}
          />
          <TagInput
            label="Good at"
            name="skill"
            max={4}
            placeholder="Type and press Enter"
            value={frog.skills}
            onValueChange={set("skills")}
          />
        </section>
        <section className="show-stack">
          <SectionHead level={3} title="The pond" />
          <Combobox
            label="Home"
            name="home"
            options={PONDS}
            value={frog.home}
            onValueChange={set("home")}
            placeholder="Type to search"
            emptyLabel="No pond by that name"
          />
          <MultiSelect
            label="Awake on"
            name="awake"
            options={["Rain", "Full moon", "Weekends", "New episodes"]}
            value={frog.awake}
            onValueChange={set("awake")}
          />
          <NumberInput
            label="Flies a day"
            name="flies"
            min={0}
            max={40}
            hint="40 at most, for the sake of the flies"
            value={frog.flies}
            onValueChange={set("flies")}
          />
          <RadioGroup
            variant="cards"
            label="Keep the saves"
            name="saves"
            defaultValue="here"
            options={[
              {
                value: "here",
                label: "On this machine",
                description: "Nothing leaves your disk.",
              },
              {
                value: "cloud",
                label: "In the cloud",
                description: "Follows you, and needs an account.",
              },
            ]}
          />
          <Switch side="end" label="Warn about herons" defaultChecked />
        </section>
        <section className="show-stack show-settings__card">
          <SectionHead level={3} title="How the others see you" />
          <Card
            tone="accent"
            data-accent={frog.color ? "custom" : undefined}
            className="show-settings__face"
            style={
              frog.color
                ? ({ "--frog-accent": frog.color } as CSSProperties)
                : undefined
            }
          >
            {settings.cover && (
              <img
                src={settings.cover}
                alt=""
                className="show-settings__cover"
              />
            )}
            <div className="show-settings__person">
              <div className="show-settings__who">
                <Avatar
                  decorative
                  size="xl"
                  tone="accent"
                  name={frog.name || "?"}
                  src={settings.photo}
                />
                <div>
                  <h4 className="show-title">{frog.name || "Nobody yet"}</h4>
                  <Text size="sm">{frog.about || "Not much of a talker."}</Text>
                </div>
              </div>
              <div className="show-settings__facts">
                {frog.skills.length > 0 && (
                  <div className="show-row">
                    {frog.skills.map((skill) => (
                      <Tag
                        key={skill}
                        tone="accent"
                        style={
                          {
                            "--frog-tone": frog.color || undefined,
                          } as CSSProperties
                        }
                      >
                        {skill}
                      </Tag>
                    ))}
                  </div>
                )}
                <div className="show-settings__list">
                  <InfoRow
                    variant="plain"
                    label="Home"
                    value={homeName}
                    note={home?.description}
                  />
                  <InfoRow
                    variant="plain"
                    label="Eats"
                    value={`${frog.flies ?? 0} flies a day`}
                    note={(frog.flies ?? 0) > 25 ? "They are worried" : ""}
                  />
                  <InfoRow variant="plain" label="Naps" value={nap} />
                  <InfoRow
                    variant="plain"
                    label="Awake"
                    value={frog.awake.join(", ") || "Hardly ever"}
                  />
                  <InfoRow
                    variant="plain"
                    label="Born"
                    value={
                      frog.born ? writeBirth(frog.born) : "Under a lily pad"
                    }
                  />
                </div>
              </div>
            </div>
          </Card>
          <Text size="xs" color="dim">
            It changes while you type.
          </Text>
        </section>
        <section className="show-stack">
          <SectionHead level={3} title="The door" />
          <PasswordInput
            label="New password"
            name="password"
            autoComplete="new-password"
            hint="12 characters, or empty to keep yours"
            value={settings.password}
            onValueChange={settings.setPassword}
            error={settings.passwordError}
          />
          <PinInput
            block
            label="Phone code"
            name="code"
            hint="Only if you are changing phones"
            value={settings.code}
            onValueChange={settings.setCode}
            error={settings.codeError}
          />
          <Switch side="end" label="Lock at sunrise" />
          <Switch side="end" label="Let strangers knock" defaultChecked />
          <Switch side="end" label="Croak when it opens" />
        </section>
        <section className="show-stack">
          <SectionHead level={3} title="Next long nap" />
          <Calendar
            label="Next long nap"
            className="show-settings__nap"
            value={frog.nap}
            onValueChange={set("nap")}
          />
        </section>
        <section className="show-stack show-settings__files">
          <SectionHead level={3} title="Friends and files" />
          <CopyField
            label="Invite a friend"
            value="https://pond.example/7f3a"
          />
          <ImageCropper
            label="Cover"
            name="cover"
            aspect={5 / 2}
            maxSize={5 * 1024 * 1024}
            hint="Goes on top of your card"
            onFileChange={settings.setCover}
          />
          <FileUpload
            label="Old saves"
            name="old"
            multiple
            maxFiles={3}
            accept=".sav,.zip"
            hint=".sav or .zip, three at most"
          />
        </section>
      </div>
      <div className="show-settings__bar">
        <span role="status">
          {settings.status === "saved" && (
            <StatusDot tone="success">Saved. The pond noticed.</StatusDot>
          )}
        </span>
        <Button type="reset" variant="ghost">
          Undo changes
        </Button>
        <Button
          type="submit"
          className="show-settings__save"
          loading={settings.status === "saving"}
        >
          {settings.status === "saving" ? "Saving" : "Save"}
        </Button>
      </div>
    </form>
  );
}
