import { Card, Heading, Reveal, Text } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Reveal effect="crt">
      <Card title="Channel 3">Good evening.</Card>
    </Reveal>
  );
}

export function Glitch() {
  return (
    <Reveal effect="glitch">
      <Heading glow>NO SIGNAL</Heading>
    </Reveal>
  );
}

export function Rise() {
  return (
    <Reveal effect="rise" delay={200}>
      <Text>Comes from below.</Text>
    </Reveal>
  );
}
