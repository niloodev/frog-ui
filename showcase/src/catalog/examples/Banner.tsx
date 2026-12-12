import { Banner, Link } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Banner action={<Link href="#/components/banner">See the hours</Link>}>
      The pond closes for cleaning on Sunday.
    </Banner>
  );
}
