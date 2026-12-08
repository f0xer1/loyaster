import { Component, computed, input } from '@angular/core';
import { type RangeGoal } from '@shared/models/portfolio-goal';
import { type Tone } from '@shared/models/tone';
import { formatPercent } from '@shared/utils/format';

const BAND: Record<Tone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger-strong',
  info: 'bg-info',
};

/** Value on a scale split into coloured bands, with the target above and the value below. */
@Component({
  selector: 'app-goal-range',
  host: { class: 'block' },
  template: `
    <p class="mb-9 text-2xs tracking-wide text-fg-secondary uppercase">{{ goal().label }}</p>
    <div role="img" [attr.aria-label]="description()" class="relative mb-7">
      <span
        aria-hidden="true"
        class="absolute bottom-full mb-1 -translate-x-1/2 text-2xs whitespace-nowrap text-fg-muted"
        [style.left.%]="targetAt()"
      >
        TG: {{ targetText() }}
        <span class="block text-center leading-none text-primary">▼</span>
      </span>
      <div aria-hidden="true" class="flex h-4 overflow-hidden rounded-full">
        @for (band of bands(); track $index) {
          <span [class]="band.cls" [style.flex-grow]="band.width"></span>
        }
      </div>
      <b
        aria-hidden="true"
        class="absolute top-0 -translate-x-1/2 text-2xs leading-4 text-on-status"
        [style.left.%]="valueAt()"
      >
        {{ valueText() }}
      </b>
      <span
        aria-hidden="true"
        class="absolute top-full mt-0.5 -translate-x-1/2 text-2xs font-semibold whitespace-nowrap uppercase"
        [class]="verdict().cls"
        [style.left.%]="valueAt()"
      >
        <span class="block text-center leading-none">▲</span>
        {{ verdict().short }}
      </span>
    </div>
  `,
})
export class GoalRange {
  readonly goal = input.required<RangeGoal>();

  protected readonly bands = computed(() => {
    const { min, bands } = this.goal();
    let from = min;
    return bands.map((band) => {
      const width = band.upTo - from;
      from = band.upTo;
      return { width, cls: BAND[band.tone] };
    });
  });

  protected readonly valueAt = computed(() => this.position(this.goal().value));
  protected readonly targetAt = computed(() => {
    const [from, to] = this.goal().target;
    return this.position((from + to) / 2);
  });
  protected readonly valueText = computed(() => formatPercent(this.goal().value));
  protected readonly targetText = computed(() => {
    const [from, to] = this.goal().target;
    return from === to ? formatPercent(from) : `${from}–${formatPercent(to)}`;
  });

  protected readonly verdict = computed(() => {
    const { value, target, lowerIsBetter } = this.goal();
    const [from, to] = target;
    if (from === to) {
      const gap = Math.round(Math.abs(value - from) * 10) / 10;
      const better = lowerIsBetter ? value <= from : value >= from;
      return better
        ? {
            short: `${gap} pts better`,
            long: `${gap} points better than target`,
            cls: 'text-success',
          }
        : { short: `${gap} pts off`, long: `${gap} points off target`, cls: 'text-danger-fg' };
    }
    if (value < from) return { short: 'Below target', long: 'below target', cls: 'text-warning' };
    if (value > to) return { short: 'Above target', long: 'above target', cls: 'text-warning' };
    return { short: 'On target', long: 'on target', cls: 'text-success' };
  });

  protected readonly description = computed(
    () =>
      `${this.goal().label}: ${this.valueText()}, target ${this.targetText()}, ${this.verdict().long}`,
  );

  private position(value: number): number {
    const { min, max } = this.goal();
    return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  }
}
