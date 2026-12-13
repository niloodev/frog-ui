import { Button, FrogMark, Heading, Text } from "@niloodev/frog-ui";

import { to } from "../../hooks/useRoute";

export function NotFoundPage() {
  return (
    <div className="show-empty">
      <FrogMark size={64} animated />
      <Heading level={1} size="lg">
        Nothing lives here
      </Heading>
      <Text>The page moved or never was. The pond is this way.</Text>
      <Button variant="secondary" href={to()}>
        Go home
      </Button>
    </div>
  );
}
