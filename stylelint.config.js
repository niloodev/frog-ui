const RAW_VALUE_RULES = {
  "color-no-hex": true,
  "color-named": "never",
  "function-disallowed-list": ["rgb", "rgba", "hsl", "hsla", "oklch"],
  "declaration-property-value-allowed-list": {
    "font-family": ["/^var\\(--/", "inherit"],
    "/^transition-duration$/": ["/^var\\(--/"],
    "border-radius": ["/var\\(--/", "0", "inherit", "50%"],
  },
};

export default {
  ignoreFiles: ["**/dist/**", "**/storybook-static/**"],
  rules: {
    "block-no-empty": true,
    "declaration-block-no-duplicate-properties": [
      true,
      { ignore: ["consecutive-duplicates-with-different-values"] },
    ],
    "no-duplicate-selectors": true,
    "property-no-unknown": true,
    "selector-class-pattern": [
      "^(frog|show|sb|docs)-[a-z0-9]+(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$",
      { message: "Use frog-block__element--modifier." },
    ],
  },
  overrides: [
    {
      files: [
        "src/components/**/*.css",
        "src/styles/{base,utilities,animations}.css",
        "showcase/**/*.css",
      ],
      rules: RAW_VALUE_RULES,
    },
  ],
};
