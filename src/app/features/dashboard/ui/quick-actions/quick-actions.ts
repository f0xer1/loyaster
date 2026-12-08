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
  templateUrl: './quick-actions.html',
})
export class QuickActions {
  protected readonly actions = QUICK_ACTIONS;
  readonly actionSelected = output<QuickAction>();
}
