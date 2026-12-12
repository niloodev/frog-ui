import { PasswordInput } from "@niloodev/frog-ui";

export function Example() {
  return (
    <PasswordInput
      label="Password"
      defaultValue="ribbit-ribbit"
      hint="At least 12 characters"
    />
  );
}

export function ForANewAccount() {
  return (
    <PasswordInput
      label="New password"
      autoComplete="new-password"
      error="Use at least 12 characters"
    />
  );
}
