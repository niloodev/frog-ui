import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "dark",
    brandTitle: "frog-ui_",
    brandUrl: "https://github.com/niloodev/frog-ui",
    colorPrimary: "#4ee98a",
    colorSecondary: "#2f9b5e",
    appBg: "#0c0e12",
    appContentBg: "#0c0e12",
    appPreviewBg: "#0c0e12",
    appBorderColor: "#2a3039",
    appBorderRadius: 5,
    barBg: "#14171d",
    barTextColor: "#9aa4b2",
    barSelectedColor: "#4ee98a",
    barHoverColor: "#e8ecf1",
    textColor: "#e8ecf1",
    textMutedColor: "#9aa4b2",
    inputBg: "#232833",
    inputBorder: "#3a414d",
    inputTextColor: "#e8ecf1",
    inputBorderRadius: 3,
    fontBase: '"Geist Mono Variable", ui-monospace, monospace',
    fontCode: '"Geist Mono Variable", ui-monospace, monospace',
  }),
});
