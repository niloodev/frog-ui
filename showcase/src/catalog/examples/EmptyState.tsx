import {
  Button,
  EmptyState,
  FrogMark,
  TriangleAlertIcon,
} from "@niloodev/frog-ui";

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

export function AsAnError() {
  return (
    <EmptyState
      tone="danger"
      art={<TriangleAlertIcon />}
      title="The library did not load"
      action={<Button variant="secondary">Try again</Button>}
    >
      The file may be open in another window.
    </EmptyState>
  );
}
