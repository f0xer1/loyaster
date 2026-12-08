import { Component, input, output, signal } from '@angular/core';
import { Icon } from '@shared/ui';
import { type DetailsSection } from './details-nav.model';

@Component({
  selector: 'app-details-nav',
  imports: [Icon],
  templateUrl: './details-nav.html',
})
export class DetailsNav {
  readonly sections = input.required<readonly DetailsSection[]>();
  readonly active = input.required<string>();
  readonly itemSelect = output<string>();

  protected readonly expanded = signal<string | null>('decision-support');
}
