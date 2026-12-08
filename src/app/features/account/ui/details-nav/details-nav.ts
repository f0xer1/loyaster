import { Component, input, output, signal } from '@angular/core';
import { Icon } from '@shared/ui';

export interface DetailsSection {
  readonly id: string;
  readonly label: string;
  readonly items: readonly { readonly id: string; readonly label: string }[];
}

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
