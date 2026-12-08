import { Component, computed, input } from '@angular/core';
import { type IconName, ICONS } from './icons';

/** Decorative SVG icon. Give the surrounding control an accessible name instead. */
@Component({
  selector: 'ui-icon',
  host: { 'aria-hidden': 'true', class: 'inline-flex shrink-0' },
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      [attr.width]="size()"
      [attr.height]="size()"
      [attr.stroke-width]="strokeWidth()"
    >
      @for (shape of shapes(); track $index) {
        @switch (shape.tag) {
          @case ('path') {
            <path [attr.d]="shape.d" />
          }
          @case ('circle') {
            <circle
              [attr.cx]="shape.cx"
              [attr.cy]="shape.cy"
              [attr.r]="shape.r"
              [attr.fill]="shape.fill"
            />
          }
          @case ('rect') {
            <rect
              [attr.x]="shape.x"
              [attr.y]="shape.y"
              [attr.width]="shape.width"
              [attr.height]="shape.height"
              [attr.rx]="shape.rx"
              [attr.ry]="shape.ry"
            />
          }
          @case ('line') {
            <line
              [attr.x1]="shape.x1"
              [attr.y1]="shape.y1"
              [attr.x2]="shape.x2"
              [attr.y2]="shape.y2"
            />
          }
          @case ('polyline') {
            <polyline [attr.points]="shape.points" />
          }
          @case ('polygon') {
            <polygon [attr.points]="shape.points" />
          }
          @case ('ellipse') {
            <ellipse
              [attr.cx]="shape.cx"
              [attr.cy]="shape.cy"
              [attr.rx]="shape.rx"
              [attr.ry]="shape.ry"
            />
          }
        }
      }
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(16);
  readonly strokeWidth = input(2);

  protected readonly shapes = computed(() => ICONS[this.name()]);
}
