export const reactCode = (
  accent: string,
) => `import "@niloodev/frog-ui/styles.css";
import "@niloodev/frog-ui/fonts.css";
import { Button } from "@niloodev/frog-ui";

export function App() {
  return (
    <main className="frog-root" data-accent="${accent}">
      <Button lettering="pixel">Press start</Button>
    </main>
  );
}`;

export const CSS_CODE = `@layer theme, base, frog, components, utilities;
@import "tailwindcss";
@import "@niloodev/frog-ui/styles.css";
@import "@niloodev/frog-ui/tailwind.css";

.sign {
  @apply font-pixel text-accent;
}`;

export const nextCode = (
  accent: string,
) => `import "@niloodev/frog-ui/styles.css";
import "@niloodev/frog-ui/fonts.css";

export default function Layout({ children }) {
  return (
    <html lang="en" className="frog-root" data-accent="${accent}">
      <body>{children}</body>
    </html>
  );
}`;
