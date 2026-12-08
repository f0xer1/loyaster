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

@Component({
  selector: 'app-goal-range',
  host: { class: 'block' },
  templateUrl: './goal-range.html',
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
