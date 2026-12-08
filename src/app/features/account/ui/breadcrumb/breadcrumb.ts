import { Component, input } from '@angular/core';
import { type Params, RouterLink } from '@angular/router';

export interface Crumb {
  readonly label: string;
  readonly link?: string;
  readonly queryParams?: Params;
  readonly state?: Readonly<Record<string, string>>;
  readonly scroll?: 'manual';
}

@Component({
  selector: 'app-breadcrumb',
  imports: [RouterLink],
  templateUrl: './breadcrumb.html',
})
export class Breadcrumb {
  readonly crumbs = input.required<readonly Crumb[]>();
}
