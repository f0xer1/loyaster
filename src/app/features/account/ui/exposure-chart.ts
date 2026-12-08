import { Component, computed, input } from '@angular/core';
import { Bar, Skeleton } from '@shared/ui';
import { formatPercent } from '@shared/utils/format';
import { type ExposureSlice } from '../data-access/policy-math';

const SHOWN = 3;

// One image with the full description for screen readers.
@Component({
  selector: 'app-exposure-chart',
  imports: [Bar, Skeleton],
  template: `
    @if (!slices()) {
      <ui-skeleton>
        <div class="grid gap-3">
          @for (bar of [1, 2, 3, 4]; track bar) {
            <div class="ghost h-4.5"></div>
          }
        </div>
      </ui-skeleton>
    } @else if (bars().length) {
      <ul role="img" [attr.aria-label]="description()" class="grid gap-3">
        @for (bar of bars(); track bar.lob) {
          <li aria-hidden="true" class="grid grid-cols-[minmax(0,1fr)_9.5rem] items-center gap-3">
            <ui-bar [value]="bar.share" [thin]="true" label="" />
            <span class="truncate text-xs">
              {{ bar.lob }}: <b>{{ bar.text }}</b>
            </span>
          </li>
        }
      </ul>
    } @else {
      <p class="text-fg-muted">No policies yet.</p>
    }
  `,
})
export class ExposureChart {
  readonly slices = input.required<readonly ExposureSlice[] | null>();

  protected readonly bars = computed(() => {
    const slices = this.slices() ?? [];
    const shown = slices.slice(0, SHOWN);
    const rest = slices.slice(SHOWN).reduce((total, slice) => total + slice.share, 0);
    const bars = rest > 0 ? [...shown, { lob: 'Other', share: rest }] : shown;
    return bars.map((bar) => ({ ...bar, text: formatPercent(bar.share) }));
  });

  protected readonly description = computed(
    () =>
      `Exposure: ${this.bars()
        .map((bar) => `${bar.lob} ${bar.text}`)
        .join(', ')}`,
  );
}
