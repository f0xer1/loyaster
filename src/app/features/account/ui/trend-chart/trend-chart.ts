import { Component, computed, input } from '@angular/core';
import { type TrendPoint } from '@shared/models/trend';
import { WIDTH, HEIGHT, PAD } from './trend-chart.constants';

@Component({
  selector: 'app-trend-chart',
  host: { class: 'block' },
  templateUrl: './trend-chart.html',
})
export class TrendChart {
  readonly points = input.required<readonly TrendPoint[]>();
  readonly label = input('Trend');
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
