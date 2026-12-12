import { Button, Link, Logo, Topbar } from "@niloodev/frog-ui";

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
