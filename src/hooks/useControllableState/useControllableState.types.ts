export interface ControllableStateOptions<TValue> {
  value?: TValue | undefined;
  defaultValue: TValue;
  onChange?: ((value: TValue) => void) | undefined;
}
