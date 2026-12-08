export interface Choice<T extends string = string> {
  readonly value: T;
  readonly label: string;
}

export interface ChoiceGroup<T extends string = string> {
  readonly label: string;
  readonly choices: readonly Choice<T>[];
}
