import { FileUpload } from "@niloodev/frog-ui";

export function Example() {
  return <FileUpload label="Save file" />;
}

export function WithRules() {
  return (
    <FileUpload
      label="Screenshots"
      multiple
      maxFiles={3}
      accept="image/*"
      maxSize={2 * 1024 * 1024}
      hint="Up to three images, 2 MB each"
    />
  );
}
