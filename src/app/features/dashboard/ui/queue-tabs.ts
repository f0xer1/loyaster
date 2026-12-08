import { Component, type ElementRef, input, output, viewChildren } from '@angular/core';
import { type WorkQueueTab } from '@shared/models/work-item';
import { type QueueTabView } from '../data-access/work-queue-store';

/**
 * WAI-ARIA tabs with a roving tabindex: Tab enters the selected tab only, arrows,
 * Home and End move between tabs and select them (automatic activation).
 */
@Component({
  selector: 'app-queue-tabs',
  host: {
    role: 'tablist',
    '[attr.aria-label]': 'label()',
    class: 'flex flex-wrap gap-2',
    '(keydown)': 'onKeydown($event)',
  },
  template: `
    @for (tab of tabs(); track tab.id) {
      <button
        #tabButton
        type="button"
        role="tab"
        [id]="tabId(tab.id)"
        [attr.aria-selected]="tab.id === selected()"
        [attr.aria-controls]="panelId()"
        [tabIndex]="tab.id === selected() ? 0 : -1"
        class="h-7 rounded-full px-3 text-xs font-medium transition-colors"
        [class]="
          tab.id === selected()
            ? 'bg-primary-solid text-on-primary'
            : 'bg-surface-sunken text-fg hover:bg-row-hover'
        "
        (click)="selectedChange.emit(tab.id)"
      >
        {{ tab.label }}
        @if (tab.count !== null) {
          ({{ tab.count }})
        }
      </button>
    }
  `,
})
export class QueueTabs {
  readonly tabs = input.required<readonly QueueTabView[]>();
  readonly selected = input.required<WorkQueueTab>();
  readonly label = input.required<string>();
  /** id of the tabpanel element these tabs control. */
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
