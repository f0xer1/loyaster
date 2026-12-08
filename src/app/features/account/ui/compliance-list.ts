import { Component, input } from '@angular/core';
import { type ComplianceItem } from '@shared/models/account';
import { Icon } from '@shared/ui';

@Component({
  selector: 'app-compliance-list',
  imports: [Icon],
  template: `
    <ul class="grid gap-5 sm:grid-cols-2">
      @for (item of items(); track item.label) {
        <li class="flex items-center gap-3">
          <span
            aria-hidden="true"
            class="grid size-6 shrink-0 place-items-center rounded-full border-2"
            [class]="item.done ? 'border-success text-success' : 'border-warning text-warning'"
          >
            <ui-icon [name]="item.done ? 'check' : 'alert'" [size]="12" [strokeWidth]="3" />
          </span>
          {{ item.label }}
          <span class="sr-only">{{ item.done ? 'done' : 'outstanding' }}</span>
        </li>
      }
    </ul>
  `,
})
export class ComplianceList {
  readonly items = input.required<readonly ComplianceItem[]>();
}
