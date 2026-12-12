import { CodeBlock } from "@niloodev/frog-ui";

export function Example() {
  return <CodeBlock title="App.tsx" code={"<Button>Start</Button>"} />;
}

export function WithLineNumbers() {
  return (
    <CodeBlock
      lineNumbers
      language="css"
      title="theme.css"
      code={".pond {\n  --frog-accent: #ff8a4c;\n  padding: 12px;\n}"}
    />
  );
}
