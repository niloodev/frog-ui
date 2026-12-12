import { Field } from "@niloodev/frog-ui";

export function Example() {
  return (
    <Field controlId="alarm" label="Wake me at" hint="Any control fits">
      <div className="frog-input">
        <input
          id="alarm"
          type="time"
          defaultValue="06:30"
          className="frog-input__control"
        />
      </div>
    </Field>
  );
}

export function WithError() {
  return (
    <Field controlId="bed" label="Asleep by" error="Frogs are up until 23 h">
      <div className="frog-input">
        <input
          id="bed"
          type="time"
          defaultValue="21:30"
          aria-invalid
          className="frog-input__control"
        />
      </div>
    </Field>
  );
}
