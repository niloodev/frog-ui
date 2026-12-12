import { fileURLToPath } from "node:url";

export const alias = [
  {
    find: "@niloodev/frog-ui/styles.css",
    replacement: fileURLToPath(
      new URL("./src/styles/index.css", import.meta.url),
    ),
  },
  {
    find: "@niloodev/frog-ui/fonts.css",
    replacement: fileURLToPath(
      new URL("./src/styles/fonts.css", import.meta.url),
    ),
  },
  {
    find: "@niloodev/frog-ui",
    replacement: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
  },
  {
    find: /^@\//,
    replacement: fileURLToPath(new URL("./src/", import.meta.url)),
  },
];
