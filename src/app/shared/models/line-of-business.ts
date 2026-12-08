export type LineAccent = 'primary' | 'success' | 'violet' | 'warning' | 'danger' | 'muted';

export interface LineOfBusiness {
  readonly id: number;
  readonly name: string;
  readonly icon: string;
  readonly accent: LineAccent;
}
