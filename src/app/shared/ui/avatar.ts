import { Component, computed, input } from '@angular/core';

/** Initials in a circle. Decorative: the name is always printed next to it. */
@Component({
  selector: 'ui-avatar',
  host: {
    'aria-hidden': 'true',
    '[class]': 'classes()',
  },
  template: `{{ initials() }}`,
})
export class Avatar {
  readonly name = input.required<string>();
  readonly size = input<'sm' | 'md'>('sm');

  protected readonly initials = computed(() =>
    this.name()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join(''),
  );
  protected readonly classes = computed(
    () =>
      `inline-grid shrink-0 place-items-center rounded-full bg-primary-strong font-semibold text-on-primary ${
        this.size() === 'sm' ? 'size-7 text-2xs' : 'size-9 text-xs'
      }`,
  );
}
