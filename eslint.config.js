import js from "@eslint/js";
import prettier from "eslint-config-prettier/flat";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

const LAYERS = [
  "tools",
  "hooks",
  "components/atoms",
  "components/molecules",
  "components/organisms",
];

const DEEP_IMPORT = {
  regex: "^@/components/(atoms|molecules|organisms)/[^/]+/.+",
  message: "Import a unit from its barrel. See docs/ARCH.md.",
};

const layerRules = LAYERS.map((layer, index) => ({
  files: [`src/${layer}/**/*.{ts,tsx}`],
  ignores: ["**/*.stories.tsx"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          DEEP_IMPORT,
          {
            group: [
              "@niloodev/frog-ui",
              "@/index",
              ...LAYERS.slice(index + 1).flatMap((upper) => [
                `@/${upper}`,
                `@/${upper}/**`,
              ]),
            ],
            message: `${layer} cannot depend on a layer above it. See docs/ARCH.md.`,
          },
          {
            regex: "^\\.\\./(\\.\\./)*[^./]+(/|$)",
            message: "Use the @/ alias outside the unit. See docs/ARCH.md.",
          },
        ],
      },
    ],
  },
}));

export default defineConfig([
  globalIgnores([
    "dist",
    "lab",
    "storybook-static",
    "showcase/dist",
    "coverage",
    "playwright-report",
    "test-results",
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector:
            ":matches(JSXAttribute[name.name='dangerouslySetInnerHTML'], Property[key.name='dangerouslySetInnerHTML'])",
          message: "Raw HTML is not allowed. See docs/SECURITY.md.",
        },
      ],
    },
  },
  ...layerRules,
  {
    files: ["showcase/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/**"],
              message: "The showcase uses only the public package.",
            },
          ],
        },
      ],
    },
  },
  prettier,
]);
