import {
  Button,
  IconButton,
  Link,
  Logo,
  MinusIcon,
  RestoreIcon,
  Tooltip,
  Topbar,
  XIcon,
} from "@niloodev/frog-ui";

export function Example() {
  return (
    <Topbar title="~/pond">
      <Link href="#/components/topbar" variant="quiet" lettering="pixel">
        Work
      </Link>
    </Topbar>
  );
}

export function OwnBrand() {
  return (
    <Topbar brand={<Logo name="POND" size="sm" />}>
      <Button size="sm">Play</Button>
    </Topbar>
  );
}

export function WindowWithoutAFrame() {
  return (
    <Topbar flush brand={<Logo name="POND" size="sm" />}>
      <div>
        <Tooltip content="Minimize" side="bottom">
          <IconButton label="Minimize" icon={<MinusIcon />} />
        </Tooltip>
        <Tooltip content="Restore" side="bottom">
          <IconButton label="Restore" icon={<RestoreIcon />} />
        </Tooltip>
        <Tooltip content="Close" side="bottom">
          <IconButton label="Close" icon={<XIcon />} />
        </Tooltip>
      </div>
    </Topbar>
  );
}

export function Preview() {
  return (
    <div className="show-frame">
      <Topbar title="~/saves" brand={<Logo name="POND" size="sm" />}>
        <Link href="#/components/topbar" variant="quiet" lettering="pixel">
          Play
        </Link>
        <Link href="#/components/topbar" variant="quiet" lettering="pixel">
          Saves
        </Link>
      </Topbar>
    </div>
  );
}
