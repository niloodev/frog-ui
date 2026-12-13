import { cpSync } from "node:fs";

cpSync("storybook-static", "showcase/dist/storybook", { recursive: true });
console.log("Storybook copied to showcase/dist/storybook.");
