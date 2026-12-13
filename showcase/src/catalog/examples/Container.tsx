import { Container, Stack, Text } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Stack>
      <Container size="sm">
        <Text>A letter to read.</Text>
      </Container>
      <Container size="md">
        <Text>A page with a picture beside the text.</Text>
      </Container>
      <Container size="lg">
        <Text>A shelf full of tapes.</Text>
      </Container>
    </Stack>
  );
}

export function Preview() {
  return (
    <div className="show-ruler">
      <span>sm</span>
      <span>md</span>
      <span>lg</span>
    </div>
  );
}
