import { A11yModule } from '@angular/cdk/a11y';
import {
  CdkConnectedOverlay,
  CdkOverlayOrigin,
  type ConnectedPosition,
} from '@angular/cdk/overlay';
import {
  Component,
  computed,
  type ElementRef,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  ACCOUNT_STATUSES,
  type AccountStatus,
  type Appetite,
  APPETITES,
} from '@shared/models/account';
import { Button, Icon } from '@shared/ui';

export interface AccountsFilterValue {
  readonly status: readonly AccountStatus[];
  readonly appetite: readonly Appetite[];
}

/** Below the button if it fits, otherwise above it. */
const POSITIONS: ConnectedPosition[] = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 6 },
  { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 6 },
  { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -6 },
  { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -6 },
];

/**
 * Filter button with a popover. Choices are a draft until Apply, so the table does
 * not reload on every checkbox. Esc or a click outside closes without applying.
 */
@Component({
  selector: 'app-accounts-filter',
  imports: [CdkOverlayOrigin, CdkConnectedOverlay, A11yModule, Button, Icon],
  templateUrl: './accounts-filter.html',
})
export class AccountsFilter {
  readonly value = input.required<AccountsFilterValue>();
  readonly apply = output<AccountsFilterValue>();

  protected readonly statuses = ACCOUNT_STATUSES;
  protected readonly appetites = APPETITES;
  protected readonly positions = POSITIONS;
  protected readonly open = signal(false);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  protected readonly draftStatus = signal<readonly AccountStatus[]>([]);
  protected readonly draftAppetite = signal<readonly Appetite[]>([]);
  protected readonly activeCount = computed(
    () => this.value().status.length + this.value().appetite.length,
  );
  protected readonly buttonLabel = computed(() =>
    this.activeCount() ? `Filter, ${this.activeCount()} active` : 'Filter',
  );

  protected toggleOpen(): void {
    if (this.open()) {
      this.close();
      return;
    }
    this.draftStatus.set(this.value().status);
    this.draftAppetite.set(this.value().appetite);
    this.open.set(true);
  }

  protected toggleStatus(status: AccountStatus, checked: boolean): void {
    this.draftStatus.update((list) => toggle(ACCOUNT_STATUSES, list, status, checked));
  }

  protected toggleAppetite(appetite: Appetite, checked: boolean): void {
    this.draftAppetite.update((list) => toggle(APPETITES, list, appetite, checked));
  }

  protected submit(): void {
    this.apply.emit({ status: this.draftStatus(), appetite: this.draftAppetite() });
    this.close();
  }

  /** Focus goes back to the Filter button, as after closing any popup. */
  protected close(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.trigger().nativeElement.focus();
  }

  protected clear(): void {
    this.draftStatus.set([]);
    this.draftAppetite.set([]);
  }

  protected isChecked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }
}

/** Keeps the canonical order, so the URL does not depend on the click order. */
function toggle<T>(all: readonly T[], list: readonly T[], item: T, on: boolean): T[] {
  return all.filter((value) => (value === item ? on : list.includes(value)));
}
