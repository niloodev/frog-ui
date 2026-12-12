import { Skeleton, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack aria-busy="true">
      <Skeleton shape="block" height={72} />
      <Skeleton width="70%" />
    </Stack>
  );
}

export function Text() {
  return (
    <Stack aria-busy="true">
      <Skeleton width="90%" />
      <Skeleton width="75%" />
      <Skeleton width="40%" />
    </Stack>
  );
}
