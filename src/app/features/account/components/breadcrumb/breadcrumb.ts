import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { type Crumb } from './breadcrumb.model';

@Component({
  selector: 'app-breadcrumb',
  imports: [RouterLink],
  templateUrl: './breadcrumb.html',
})
export class Breadcrumb {
  readonly crumbs = input.required<readonly Crumb[]>();
}
