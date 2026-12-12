import { AvatarUpload } from "@niloodev/frog-ui";

export function Example() {
  return (
    <AvatarUpload
      label="Profile picture"
      person="Ines Prado"
      hint="PNG or JPG, up to 2 MB"
      maxSize={2 * 1024 * 1024}
    />
  );
}
