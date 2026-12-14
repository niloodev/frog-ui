import { Badge, Cover } from "@niloodev/frog-ui";

import { Sprite } from "../../components/Sprite";

const SHIP = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 18" shape-rendering="crispEdges"><path fill="#0d1a2a" d="M0 0h12v18H0z"/><path fill="#f5c451" d="M8 2h2v2H8z"/><path fill="#5fb4ff" d="M5 6h2v5h2v2H3v-2h2z"/><path fill="#14532d" d="M0 14h12v4H0z"/></svg>',
)}`;

export function Example() {
  return (
    <div style={{ width: 176, padding: 16 }}>
      <Cover title="Signal Lost" aspect={2 / 3} glow />
    </div>
  );
}

export function WithPictureAndBadge() {
  return (
    <div style={{ width: 176, padding: 16 }}>
      <Cover
        title="Lighthouse"
        src={SHIP}
        alt="Cover of Lighthouse"
        aspect={2 / 3}
        color="#5fb4ff"
        glow
      >
        <Badge tone="success" className="show-cover-badge">
          Playing
        </Badge>
      </Cover>
    </div>
  );
}

export function OwnColor() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, padding: 8 }}>
      <div style={{ width: 116 }}>
        <Cover title="Hollow Pond" color="#a06bff" aspect={2 / 3} glow />
      </div>
      <div style={{ width: 116 }}>
        <Cover title="Low Tide" tone="warning" aspect={2 / 3} glow />
      </div>
    </div>
  );
}

export function Preview() {
  return (
    <div style={{ width: 132, padding: 12 }}>
      <Cover title="Kelp" tone="info" art={<Sprite name="kelp" />} glow />
    </div>
  );
}
