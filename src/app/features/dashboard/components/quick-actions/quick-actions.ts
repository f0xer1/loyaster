import { Component, output } from '@angular/core';
import { Button } from '@shared/ui';
import { QUICK_ACTIONS } from './quick-actions.constants';
import { type QuickAction } from './quick-actions.model';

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
