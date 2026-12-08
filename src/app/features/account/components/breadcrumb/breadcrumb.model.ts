import { type Params } from '@angular/router';

export interface Crumb {
  readonly label: string;
  readonly link?: string;
  readonly queryParams?: Params;
  readonly state?: Readonly<Record<string, string>>;
  readonly scroll?: 'manual';
}
