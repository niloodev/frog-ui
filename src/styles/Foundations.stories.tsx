import type { Meta, StoryObj } from "@storybook/react-vite";

const COLORS = {
  Surfaces: [
    "surface-sunken",
    "surface-app",
    "surface-card",
    "surface-raised",
    "surface-well",
  ],
  Text: ["text-strong", "text-body", "text-dim", "text-faint"],
  Borders: ["border", "border-strong", "border-control"],
  Accent: [
    "accent",
    "accent-bright",
    "accent-dim",
    "accent-deep",
    "accent-glow",
    "accent-on",
  ],
  Phosphors: ["green", "azure", "amber", "cyan", "magenta", "red"],
};

const PIXEL_SIZES = [
  "pixel-2xl",
  "pixel-xl",
  "pixel-lg",
  "pixel-md",
  "pixel-sm",
];
const TEXT_SIZES = ["text-lg", "text-md", "text-sm", "text-xs"];
const SPACES = Array.from({ length: 9 }, (_, index) => `space-${index + 1}`);

const meta = { title: "Foundations/Tokens" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Colors: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 32 }}>
      {Object.entries(COLORS).map(([group, tokens]) => (
        <section key={group}>
          <h2 className="frog-heading frog-heading--sm">{group}</h2>
          <div className="sb-swatches" style={{ marginTop: 12 }}>
            {tokens.map((token) => (
              <div key={token} className="sb-swatch">
                <div
                  className="sb-swatch-color"
                  style={{ background: `var(--frog-${token})` }}
                />
                <code>--frog-{token}</code>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

export const Type: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 20 }}>
      {PIXEL_SIZES.map((size) => (
        <div
          key={size}
          style={{
            font: `400 var(--frog-${size}) / 1 var(--frog-font-pixel)`,
            color: "var(--frog-text-strong)",
          }}
        >
          {size} 0123
        </div>
      ))}
      {TEXT_SIZES.map((size) => (
        <div key={size} style={{ fontSize: `var(--frog-${size})` }}>
          {size}: The quick brown frog jumps over the lazy log.
        </div>
      ))}
    </div>
  ),
};

export const Space: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      {SPACES.map((space) => (
        <div key={space} className="sb-row">
          <code style={{ width: 72 }}>{space}</code>
          <span
            style={{
              width: `var(--frog-${space})`,
              height: 16,
              background: "var(--frog-accent)",
            }}
          />
        </div>
      ))}
    </div>
  ),
};
