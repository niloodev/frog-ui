import { Grid, StatTile } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Grid min="7rem" columns={3} gap={3}>
      <StatTile label="Frogs" value="12" />
      <StatTile label="Flies" value="340" />
      <StatTile label="Herons" value="1" />
    </Grid>
  );
}

export function Preview() {
  return (
    <div className="show-cells">
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
