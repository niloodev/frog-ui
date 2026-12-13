import { Button, CodeBlock, Heading, Tabs, Text } from "@niloodev/frog-ui";

import { useAppearance } from "../../hooks/useAppearance";
import { CSS_CODE, nextCode, reactCode } from "./QuickStart.constants";
import { to } from "../../hooks/useRoute";

export function QuickStart() {
  const { accent } = useAppearance();

  return (
    <section className="show-section show-start" aria-labelledby="start-title">
      <div className="show-stack">
        <Heading id="start-title" size="lg">
          Three imports and you are in
        </Heading>
        <Text>
          Import the styles, put <b>frog-root</b> on the page and use the parts.
          Tailwind is optional: one more file turns every token into a utility.
        </Text>
        <div className="show-row">
          <Button href={to("components")} lettering="pixel" size="lg">
            Pick a component
          </Button>
        </div>
      </div>
      <Tabs
        label="Set up"
        variant="folder"
        items={[
          {
            value: "react",
            label: "React",
            content: <CodeBlock title="main.tsx" code={reactCode(accent)} />,
          },
          {
            value: "tailwind",
            label: "Tailwind v4",
            content: (
              <CodeBlock title="app.css" language="css" code={CSS_CODE} />
            ),
          },
          {
            value: "next",
            label: "Next",
            content: (
              <CodeBlock title="app/layout.tsx" code={nextCode(accent)} />
            ),
          },
        ]}
      />
    </section>
  );
}
