import { Component, type ElementRef, input, output, viewChildren } from '@angular/core';
import { type WorkQueueTab } from '@shared/models/work-item';
import { type QueueTabView } from '@features/dashboard/data-access/work-queue-store';

/** WAI-ARIA tabs: roving tabindex, automatic activation on arrows/Home/End. */
@Component({
  selector: 'app-queue-tabs',
  host: {
    role: 'tablist',
    '[attr.aria-label]': 'label()',
    class: 'flex flex-wrap gap-2',
    '(keydown)': 'onKeydown($event)',
  },
  templateUrl: './queue-tabs.html',
})
export class QueueTabs {
  readonly tabs = input.required<readonly QueueTabView[]>();
  readonly selected = input.required<WorkQueueTab>();
  readonly label = input.required<string>();
  readonly panelId = input.required<string>();
  readonly selectedChange = output<WorkQueueTab>();

  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  tabId(tab: WorkQueueTab): string {
    return `${this.panelId()}-tab-${tab}`;
  }

  protected onKeydown(event: KeyboardEvent): void {
    const tabs = this.tabs();
    const current = tabs.findIndex((tab) => tab.id === this.selected());
    const last = tabs.length - 1;
    const next = ((): number | null => {
      switch (event.key) {
        case 'ArrowRight':
          return current === last ? 0 : current + 1;
        case 'ArrowLeft':
          return current === 0 ? last : current - 1;
        case 'Home':
          return 0;
        case 'End':
          return last;
        default:
          return null;
      }
    })();
    const tab = next === null ? undefined : tabs[next];
    if (next === null || !tab) return;
    event.preventDefault();
    this.selectedChange.emit(tab.id);
    this.buttons()[next]?.nativeElement.focus();
  }
}
