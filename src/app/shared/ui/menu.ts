import { CdkMenu, CdkMenuItem, CdkMenuItemCheckbox, CdkMenuItemRadio } from '@angular/cdk/menu';
import { Directive } from '@angular/core';

const ITEM =
  'flex w-full items-center gap-2 rounded-sm px-3 py-2 text-left text-fg no-underline hover:bg-row-hover focus:bg-row-hover focus:outline-none aria-disabled:cursor-not-allowed aria-disabled:text-fg-muted';

/** Panel of a CDK menu, styled once for every row and toolbar menu. */
@Directive({
  selector: '[uiMenu]',
  hostDirectives: [CdkMenu],
  host: {
    class:
      'block min-w-44 rounded-lg border border-line bg-surface-raised p-1 shadow-lg shadow-black/40',
  },
})
export class Menu {}

/** Item of a `uiMenu`: a link or a button. `triggered` fires on click, Enter and Space. */
@Directive({
  selector: '[uiMenuItem]',
  hostDirectives: [
    {
      directive: CdkMenuItem,
      inputs: ['cdkMenuItemDisabled: disabled'],
      outputs: ['cdkMenuItemTriggered: triggered'],
    },
  ],
  host: { class: ITEM },
})
export class MenuItem {}

/** Checkbox item of a `uiMenu` (`role="menuitemcheckbox"`, `aria-checked`). */
@Directive({
  selector: '[uiMenuItemCheckbox]',
  hostDirectives: [
    {
      directive: CdkMenuItemCheckbox,
      inputs: ['cdkMenuItemChecked: checked'],
      outputs: ['cdkMenuItemTriggered: triggered'],
    },
  ],
  host: { class: ITEM },
})
export class MenuItemCheckbox {}

/** Radio item of a `uiMenu`; radios are exclusive within their `cdkMenuGroup`. */
@Directive({
  selector: '[uiMenuItemRadio]',
  hostDirectives: [
    {
      directive: CdkMenuItemRadio,
      inputs: ['cdkMenuItemChecked: checked'],
      outputs: ['cdkMenuItemTriggered: triggered'],
    },
  ],
  host: { class: ITEM },
})
export class MenuItemRadio {}
