import { computed, Directive, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'success';
export type ButtonSize = 'sm' | 'md';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-sm font-medium whitespace-nowrap no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary-solid text-on-primary hover:enabled:bg-primary-strong',
  outline: 'border border-primary text-link hover:enabled:bg-primary-soft',
  ghost: 'text-fg-secondary hover:enabled:bg-row-hover hover:enabled:text-fg',
  success: 'bg-success text-on-status hover:enabled:brightness-110',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-7 px-3 text-xs',
  md: 'h-8 px-4 text-sm',
};

/** Styles a native <button> or <a>; the element keeps its own semantics. */
@Directive({
  selector: 'button[uiButton], a[uiButton]',
  host: { '[class]': 'classes()' },
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');

  protected readonly classes = computed(
    () => `${BASE} ${VARIANTS[this.variant()]} ${SIZES[this.size()]}`,
  );
}

/** Square icon-only button. Always give it an aria-label. */
@Directive({
  selector: 'button[uiIconButton], a[uiIconButton]',
  host: {
    class:
      'inline-grid size-7 shrink-0 place-items-center rounded-sm text-fg-muted transition-colors hover:bg-primary-soft hover:text-fg disabled:cursor-not-allowed disabled:opacity-50',
  },
})
export class IconButton {}
