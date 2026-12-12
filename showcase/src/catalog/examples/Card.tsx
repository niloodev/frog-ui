import { Button, Card, FolderIcon } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Card
      title="Backups"
      description="The last one was 2 hours ago."
      icon={<FolderIcon />}
      tone="info"
    />
  );
}

export function AsLink() {
  return (
    <Card
      href="#/components/card"
      title="Lily Pad Tactics"
      description="The whole card is one link."
    />
  );
}

export function WithFooter() {
  return (
    <Card
      title="Delete everything"
      description="This cannot be undone."
      tone="danger"
      footer={
        <Button size="sm" variant="danger">
          Delete
        </Button>
      }
    />
  );
}
