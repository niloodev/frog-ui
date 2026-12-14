import { TagInput } from "@niloodev/frog-ui";

export function Example() {
  return (
    <TagInput
      label="Tags"
      placeholder="Type and press Enter"
      defaultValue={["puzzle", "rainy day"]}
    />
  );
}

export function UpToThree() {
  return (
    <TagInput
      label="Tags"
      max={3}
      defaultValue={["puzzle"]}
      hint="Commas and pasted lists work too"
    />
  );
}

export function WithSuggestions() {
  return (
    <TagInput
      label="Genres"
      defaultValue={["Horror"]}
      suggestions={["Action", "Puzzle", "Platformer"]}
    />
  );
}
