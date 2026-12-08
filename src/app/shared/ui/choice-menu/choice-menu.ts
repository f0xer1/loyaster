import { CdkMenuGroup, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, computed, input, output } from '@angular/core';
import { Button } from '../button';
import { Icon } from '../icon/icon';
import { type IconName } from '../icons';
import { Menu, MenuItemCheckbox, MenuItemRadio } from '../menu';

export interface Choice<T extends string = string> {
  readonly value: T;
  readonly label: string;
}

export interface ChoiceGroup<T extends string = string> {
  readonly label: string;
  readonly choices: readonly Choice<T>[];
}

@Component({
  selector: 'ui-choice-menu',
  imports: [CdkMenuTrigger, CdkMenuGroup, Button, Icon, Menu, MenuItemCheckbox, MenuItemRadio],
  templateUrl: './choice-menu.html',
})
export class ChoiceMenu {
  readonly label = input.required<string>();
  readonly icon = input<IconName>('filter');
  readonly groups = input.required<readonly ChoiceGroup[]>();
  readonly selected = input.required<readonly string[]>();
  readonly multiple = input(false);
  readonly selectedChange = output<readonly string[]>();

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
