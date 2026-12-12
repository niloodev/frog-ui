import { Avatar, Card, StatusDot, Text } from "@niloodev/frog-ui";
import type { AvatarStatus } from "@niloodev/frog-ui";

const CREW: { name: string; status: AvatarStatus; doing: string }[] = [
  { name: "Ines Prado", status: "online", doing: "Drawing the new tiles" },
  { name: "Tomo Reyes", status: "busy", doing: "Boss music, do not disturb" },
  { name: "Bea Lund", status: "away", doing: "Back at 15 h" },
  { name: "Otto Lund", status: "offline", doing: "Hibernating until March" },
];

export function Crew() {
  return (
    <Card
      title="Crew"
      action={
        <StatusDot live tone="success">
          1 online
        </StatusDot>
      }
    >
      <ul className="show-crew">
        {CREW.map((person) => (
          <li key={person.name}>
            <Avatar name={person.name} status={person.status} />
            <div>
              <Text as="div" size="sm" color="strong">
                {person.name}
              </Text>
              <Text as="div" size="xs">
                {person.doing}
              </Text>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
