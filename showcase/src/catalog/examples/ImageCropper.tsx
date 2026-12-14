import { Button, ImageCropper, ImageIcon, SearchIcon } from "@niloodev/frog-ui";

export function Example() {
  return (
    <ImageCropper
      label="Cover"
      aspect={16 / 9}
      maxSize={5 * 1024 * 1024}
      hint="PNG or JPG, up to 5 MB"
      actions={
        <Button
          size="sm"
          variant="secondary"
          icon={<ImageIcon />}
          onClick={(event) => void tryPicture(event.currentTarget)}
        >
          Try it with a pond
        </Button>
      }
    />
  );
}

export function Round() {
  return <ImageCropper label="Portrait" shape="circle" outputWidth={512} />;
}

export function CompactAvatar() {
  return <ImageCropper label="Avatar" size="sm" shape="circle" />;
}

export function TallWithAction() {
  return (
    <ImageCropper
      label="Cover"
      aspect={2 / 3}
      actions={
        <Button size="sm" variant="secondary" icon={<SearchIcon />}>
          Search covers
        </Button>
      }
    />
  );
}

export function Preview() {
  return (
    <div className="show-still show-crop">
      <div className="show-crop__window" />
    </div>
  );
}

const SKY = ["#0d1a2a", "#13294a", "#1d3d66"];

/** Draws a pixel pond and gives it to the cropper above, as if chosen. */
async function tryPicture(button: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 320;
  const pen = canvas.getContext("2d")!;
  SKY.forEach((color, row) => {
    pen.fillStyle = color;
    pen.fillRect(0, row * 64, 480, 64);
  });
  pen.fillStyle = "#f5c451";
  pen.fillRect(352, 40, 48, 48);
  pen.fillStyle = "#14532d";
  pen.fillRect(0, 208, 480, 112);
  pen.fillStyle = "#4ee98a";
  pen.fillRect(176, 160, 128, 64);
  pen.fillRect(184, 136, 32, 32);
  pen.fillRect(264, 136, 32, 32);
  pen.fillStyle = "#07080a";
  pen.fillRect(196, 148, 8, 8);
  pen.fillRect(276, 148, 8, 8);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done));
  const field = button
    .closest(".show-stage")
    ?.querySelector<HTMLInputElement>("input[type=file]");
  if (!blob || !field) return;
  const box = new DataTransfer();
  box.items.add(new File([blob], "pond.png", { type: "image/png" }));
  field.files = box.files;
  field.dispatchEvent(new Event("change", { bubbles: true }));
}
