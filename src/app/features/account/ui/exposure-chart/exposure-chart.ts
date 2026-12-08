import { Component, computed, input } from '@angular/core';
import { Bar, Skeleton } from '@shared/ui';
import { formatPercent } from '@shared/utils/format';
import { type ExposureSlice } from '@features/account/data-access/policy-math';
import { SHOWN } from './exposure-chart.constants';

// One image with the full description for screen readers.
@Component({
  selector: 'app-exposure-chart',
  imports: [Bar, Skeleton],
  templateUrl: './exposure-chart.html',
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
