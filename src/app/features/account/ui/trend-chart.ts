import { Component, computed, input } from '@angular/core';
import { type TrendPoint } from '@shared/models/trend';

const WIDTH = 300;
const HEIGHT = 60;
const PAD = 5;

/** Sparkline in plain SVG; no chart library for one line. */
@Component({
  selector: 'app-trend-chart',
  host: { class: 'block' },
  template: `
    <svg
      role="img"
      [attr.aria-label]="description()"
      [attr.viewBox]="'0 0 ' + width + ' ' + height"
      preserveAspectRatio="none"
      class="w-full"
      [class]="tall() ? 'h-40' : 'h-12'"
    >
      <polyline
        [attr.points]="polyline()"
        fill="none"
        class="stroke-primary"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
    </svg>
    <p aria-hidden="true" class="mt-1 flex justify-between text-xs text-fg-muted">
      @for (label of labels(); track $index) {
        <span>{{ label }}</span>
      }
    </p>
  `,
})
export class TrendChart {
  readonly points = input.required<readonly TrendPoint[]>();
  /** What the values are, for the accessible description. */
  readonly label = input('Trend');
  /** Formats values in the accessible description. */
  readonly format = input<(value: number) => string>((value) => `${value} percent`);
  readonly tall = input(false);

  protected readonly width = WIDTH;
  protected readonly height = HEIGHT;

  protected readonly polyline = computed(() => {
    const points = this.points();
    const values = points.map((point) => point.value);
    const min = Math.min(...values);
    const range = Math.max(...values) - min || 1;
    const step = points.length > 1 ? (WIDTH - 2 * PAD) / (points.length - 1) : 0;
    return points
      .map((point, index) => {
        const x = PAD + index * step;
        const y = HEIGHT - PAD - ((point.value - min) / range) * (HEIGHT - 2 * PAD);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  });

  protected readonly labels = computed(() =>
    this.points()
      .map((point) => point.label)
      .filter(Boolean),
  );

  protected readonly description = computed(() => {
    const points = this.points();
    if (points.length === 0) return `${this.label()}: no data`;
    const first = points[0];
    const last = points[points.length - 1];
    const direction = last.value >= first.value ? 'rising' : 'falling';
    const format = this.format();
    return `${this.label()}, ${first.label} to ${last.label}, ${direction} from ${format(first.value)} to ${format(last.value)}`;
  });
}
