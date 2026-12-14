import { Logo, Stack } from "@niloodev/frog-ui";

export function Example() {
  return <Logo name="POND" />;
}

export function Sizes() {
  return (
    <Stack direction="row" gap={3}>
      <Logo name="POND" size="sm" />
      <Logo name="POND" size="md" />
      <Logo name="POND" size="lg" />
    </Stack>
  );
}

export function Opening() {
  return <Logo name="POND" size="xl" />;
}

export function OwnMark() {
  return (
    <Logo
      name="VEE"
      size="lg"
      mark={
        <svg viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
          <path
            fill="currentColor"
            d="M1 0h1v1H1zM1 1h3v1H1zM1 2h5v1H1zM1 3h6v1H1zM1 4h4v1H1zM1 5h2v1H1z"
          />
          <path fill="var(--frog-text-strong)" d="M0 0h1v7H0z" />
          <path
            fill="var(--frog-accent-deep)"
            d="M5 4h2v1H5zM3 5h2v1H3zM1 6h1v1H1z"
          />
        </svg>
      }
    />
  );
}
