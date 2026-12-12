import { Link, Text, Stack } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Text>
      Start with <Link href="#/components">the list</Link>, then visit{" "}
      <Link href="https://github.com/niloodev" external>
        GitHub
      </Link>
    </Text>
  );
}

export function Navigation() {
  return (
    <Stack direction="row" gap={3}>
      <Link href="#/components" variant="quiet" lettering="pixel">
        Work
      </Link>
      <Link href="#/components" variant="quiet" lettering="pixel">
        Contact
      </Link>
    </Stack>
  );
}
