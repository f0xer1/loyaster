import { CdkMenuGroup, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, computed, input, output } from '@angular/core';
import { Button } from './button';
import { Icon } from './icon';
import { type IconName } from './icons';
import { Menu, MenuItemCheckbox, MenuItemRadio } from './menu';

export interface Choice<T extends string = string> {
  readonly value: T;
  readonly label: string;
}

export interface ChoiceGroup<T extends string = string> {
  /** Names the group for screen readers; shown as a heading when there are several. */
  readonly label: string;
  readonly choices: readonly Choice<T>[];
}

/**
 * Toolbar button with a menu of choices: checkboxes (`multiple`, e.g. a filter) or radios
 * (e.g. group by), one radio per group (e.g. sort field and order). Holds no state: it
 * shows `selected` and emits the next selection.
 */
@Component({
  selector: 'ui-choice-menu',
  imports: [CdkMenuTrigger, CdkMenuGroup, Button, Icon, Menu, MenuItemCheckbox, MenuItemRadio],
  template: `
    <button
      type="button"
      uiButton
      variant="outline"
      size="sm"
      [cdkMenuTriggerFor]="menu"
      [attr.aria-label]="triggerLabel()"
    >
      <ui-icon [name]="icon()" [size]="14" />
      {{ label() }}
      @if (multiple() && selected().length) {
        <span
          aria-hidden="true"
          class="grid size-4 place-items-center rounded-full bg-primary-solid text-2xs text-on-primary"
        >
          {{ selected().length }}
        </span>
      } @else if (!multiple() && selectedLabel(); as text) {
        <span aria-hidden="true" class="text-fg-secondary">· {{ text }}</span>
      }
    </button>
    <ng-template #menu>
      <div uiMenu>
        @for (group of groups(); track group.label) {
          <div cdkMenuGroup role="group" [attr.aria-label]="group.label">
            @if (groups().length > 1) {
              <p
                aria-hidden="true"
                class="px-3 pt-2 pb-1 text-2xs font-semibold tracking-wide text-fg-muted uppercase"
              >
                {{ group.label }}
              </p>
            }
            @for (choice of group.choices; track choice.value) {
              @let checked = selected().includes(choice.value);
              @if (multiple()) {
                <button
                  type="button"
                  uiMenuItemCheckbox
                  [checked]="checked"
                  (triggered)="toggle(choice.value)"
                >
                  <ui-icon name="check" [size]="14" [class.invisible]="!checked" />
                  {{ choice.label }}
                </button>
              } @else {
                <button
                  type="button"
                  uiMenuItemRadio
                  [checked]="checked"
                  (triggered)="choose(group, choice.value)"
                >
                  <span
                    aria-hidden="true"
                    class="grid size-3.5 place-items-center rounded-full border border-fg-muted"
                  >
                    @if (checked) {
                      <span class="size-1.5 rounded-full bg-link"></span>
                    }
                  </span>
                  {{ choice.label }}
                </button>
              }
            }
          </div>
        }
      </div>
    </ng-template>
  `,
})
export class ChoiceMenu {
  readonly label = input.required<string>();
  readonly icon = input<IconName>('filter');
  readonly groups = input.required<readonly ChoiceGroup[]>();
  readonly selected = input.required<readonly string[]>();
  readonly multiple = input(false);
  readonly selectedChange = output<readonly string[]>();

  /** Labels of the chosen radios, e.g. "Premium, Descending". */
  protected readonly selectedLabel = computed(() => {
    const selected = this.selected();
    return this.groups()
      .flatMap((group) => group.choices)
      .filter((choice) => selected.includes(choice.value))
      .map((choice) => choice.label)
      .join(', ');
  });

  /** The visible count and choice are hidden from screen readers; the label says it all. */
  protected readonly triggerLabel = computed(() => {
    if (this.multiple()) {
      const count = this.selected().length;
      return count ? `${this.label()}, ${count} selected` : this.label();
    }
    const chosen = this.selectedLabel();
    return chosen ? `${this.label()}: ${chosen}` : this.label();
  });

  /** Replaces the choice of this group and keeps the other groups' choices. */
  protected choose(group: ChoiceGroup, value: string): void {
    const others = this.selected().filter(
      (selected) => !group.choices.some((choice) => choice.value === selected),
    );
    this.selectedChange.emit([...others, value]);
  }

  protected toggle(value: string): void {
    const selected = this.selected();
    this.selectedChange.emit(
      selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value],
    );
  }
}
