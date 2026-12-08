import { Directive, ElementRef, inject } from '@angular/core';

const INTERACTIVE = 'a, button, input, select, textarea, label, [role="menu"], [role="menuitem"]';

@Directive({
  selector: 'tr[uiRowLink]',
  host: { class: 'cursor-pointer', '(click)': 'open($event)' },
})
export class RowLink {
  readonly #row = inject<ElementRef<HTMLTableRowElement>>(ElementRef);

  protected open(event: MouseEvent): void {
    const target = event.target as Element | null;
    if (target?.closest(INTERACTIVE)) return;
    if (window.getSelection()?.toString()) return;

    this.#row.nativeElement.querySelector('a[href]')?.dispatchEvent(
      new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        ctrlKey: event.ctrlKey,
        metaKey: event.metaKey,
        shiftKey: event.shiftKey,
        altKey: event.altKey,
        button: event.button,
      }),
    );
  }
}
