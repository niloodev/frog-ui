import { Accordion, Code, Heading, Text } from "@niloodev/frog-ui";

import sizes from "../../sizes.json";

const QUESTIONS = [
  {
    id: "weight",
    title: "How heavy is it?",
    content: (
      <Text>
        Nothing comes along: there are no runtime dependencies. One button is{" "}
        {sizes.button} KB, and you only pay for what you import. The site you
        are on uses every part.
      </Text>
    ),
  },
  {
    id: "tailwind",
    title: "Do I need Tailwind?",
    content: (
      <Text>
        No. It is plain CSS. If you already have Tailwind v4, one more file
        turns every token into a utility.
      </Text>
    ),
  },
  {
    id: "server",
    title: "Does it work with Next and server components?",
    content: (
      <Text>
        Yes. Parts that only draw run on the server. The ones that react to you
        carry their own <Code>use client</Code>.
      </Text>
    ),
  },
  {
    id: "light",
    title: "Is there a light theme?",
    content: (
      <Text>
        No, and there will not be one soon. The glow needs the dark. What you
        can change is the phosphor, with five colors or your own.
      </Text>
    ),
  },
  {
    id: "npm",
    title: "Can I install it today?",
    content: (
      <Text>
        Not yet. It goes to npm with version 0.1.0. Until then, the code is the
        place to look.
      </Text>
    ),
  },
];

export function Questions() {
  return (
    <section
      className="show-section show-start"
      aria-labelledby="questions-title"
    >
      <div className="show-stack">
        <Heading id="questions-title" size="lg">
          Asked at the edge of the pond
        </Heading>
        <Text>Short answers, before you jump in.</Text>
      </div>
      <Accordion single defaultValue={["weight"]} items={QUESTIONS} />
    </section>
  );
}
