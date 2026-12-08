import { Component, output } from '@angular/core';
import { Button } from '@shared/ui';

export const QUICK_ACTIONS = [
  'New Submission',
  'Quote Builder',
  'Risks Models',
  'Documents Upload',
] as const;
export type QuickAction = (typeof QUICK_ACTIONS)[number];

@Component({
  selector: 'app-quick-actions',
  imports: [Button],
  host: { class: 'grid gap-2' },
  template: `
    @for (action of actions; track action) {
      <button type="button" uiButton class="w-full" (click)="actionSelected.emit(action)">
        {{ action }}
      </button>
    }
  `,
})
export class QuickActions {
  protected readonly actions = QUICK_ACTIONS;
  readonly actionSelected = output<QuickAction>();
}
