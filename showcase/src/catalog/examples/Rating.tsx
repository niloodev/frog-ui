import { Rating, Stack } from "@niloodev/frog-ui";

export function Example() {
  return <Rating label="Your rating" defaultValue={4} showValue clearable />;
}

export function Hearts() {
  return <Rating label="Health" shape="heart" defaultValue={3} />;
}

export function Average() {
  return <Rating label="Average" value={3.5} readOnly showValue />;
}

export function Sizes() {
  return (
    <Stack>
      <Rating label="Small" size="sm" defaultValue={4} />
      <Rating label="Medium" size="md" defaultValue={4} />
      <Rating label="Large" size="lg" defaultValue={4} />
    </Stack>
  );
}

export function WithLabel() {
  return <Rating label="Your rating" defaultValue={3} showLabel clearable />;
}
