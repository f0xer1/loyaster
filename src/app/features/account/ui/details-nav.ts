import { Component, input, output, signal } from '@angular/core';
import { Icon } from '@shared/ui';

export interface DetailsSection {
  readonly id: string;
  readonly label: string;
  /** Null while the items load. The count shown is the number of items. */
  readonly items: readonly { readonly id: string; readonly label: string }[] | null;
}

/** Accordion of detail sections. Selecting an item emits its id; the page decides where to go. */
@Component({
  selector: 'app-details-nav',
  imports: [Icon],
  template: `
    <nav aria-label="Account details sections" class="grid gap-1">
      @for (section of sections(); track section.id) {
        @let open = expanded() === section.id;
        <div class="rounded-sm" [class.bg-surface-raised]="open">
          <button
            type="button"
            class="flex w-full items-center justify-between gap-2 rounded-sm px-4 py-3 text-left text-xs font-bold tracking-wide text-fg-secondary uppercase"
            [attr.aria-expanded]="open"
            [attr.aria-controls]="'details-' + section.id"
            (click)="expanded.set(open ? null : section.id)"
          >
            {{ section.label }}
            <span class="flex items-center gap-2">
              <span
                class="grid h-6 min-w-6 place-items-center rounded-sm bg-surface-raised px-1"
                [class.border]="open"
              >
                @if (section.items; as items) {
                  {{ items.length }}
                } @else {
                  <span class="sr-only">loading</span><span aria-hidden="true">…</span>
                }
              </span>
              <ui-icon name="chevron-down" [size]="14" [class.rotate-180]="open" />
            </span>
          </button>
          <ul [id]="'details-' + section.id" [hidden]="!open" class="px-4 pb-3">
            @for (item of section.items ?? []; track item.id) {
              <li>
                <button
                  type="button"
                  class="w-full rounded-sm px-3 py-2 text-left hover:bg-row-hover"
                  [class.text-link]="item.id === active()"
                  [attr.aria-current]="item.id === active() ? 'true' : null"
                  (click)="itemSelect.emit(item.id)"
                >
                  {{ item.label }}
                </button>
              </li>
            } @empty {
              <li class="px-3 py-2 text-fg-muted">
                {{ section.items ? 'Nothing here yet.' : 'Loading…' }}
              </li>
            }
          </ul>
        </div>
      }
    </nav>
  `,
})
export class DetailsNav {
  readonly sections = input.required<readonly DetailsSection[]>();
  readonly active = input.required<string>();
  readonly itemSelect = output<string>();

  protected readonly expanded = signal<string | null>('decision-support');
}
