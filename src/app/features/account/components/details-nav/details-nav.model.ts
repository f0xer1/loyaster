export interface DetailsSection {
  readonly id: string;
  readonly label: string;
  readonly items: readonly { readonly id: string; readonly label: string }[];
}
