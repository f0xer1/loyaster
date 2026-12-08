import { Directive, ElementRef, inject } from '@angular/core';

const INTERACTIVE = 'a, button, input, select, textarea, label, [role="menu"], [role="menuitem"]';

/**
 * Makes a whole table row open the row's first link on mouse click. Keyboard and screen
 * reader users still reach the link itself, so the row adds no extra tab stop. Clicks on
 * buttons, menus and links inside the row keep their own behaviour, and selecting text
 * does not navigate.
 */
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

    // Re-dispatch so RouterLink sees the modifier keys (Ctrl or Cmd opens a new tab).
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
