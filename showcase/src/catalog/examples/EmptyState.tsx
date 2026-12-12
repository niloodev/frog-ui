import { Button, EmptyState, FrogMark } from "@niloodev/frog-ui";

export function Example() {
  return (
    <EmptyState
      art={<FrogMark size={56} />}
      title="No saves yet"
      action={<Button>Start a game</Button>}
    >
      They show up here after the first hour of play.
    </EmptyState>
  );
}
