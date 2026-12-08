import { CdkMenu, CdkMenuItemRadio, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, input, output } from '@angular/core';
import { type Me } from '@shared/models/me';
import { type Role, ROLES } from '@shared/models/role';

/** Avatar button with the mock role switcher (underwriter can edit, viewer cannot). */
@Component({
  selector: 'app-user-menu',
  imports: [CdkMenuTrigger, CdkMenu, CdkMenuItemRadio],
  template: `
    <button
      type="button"
      [cdkMenuTriggerFor]="menu"
      [attr.aria-label]="'User menu, role: ' + role()"
      class="grid size-9 place-items-center rounded-full bg-primary-strong text-xs font-semibold text-on-primary hover:brightness-125"
    >
      {{ me()?.initials ?? '?' }}
    </button>

    <ng-template #menu>
      <div
        cdkMenu
        [attr.aria-label]="(me()?.name ?? 'User') + ', demo role'"
        class="mt-2 min-w-56 rounded-lg border border-line bg-surface-raised p-1 shadow-lg shadow-black/40"
      >
        <!-- A menu may only contain menu items, so the header is visual only; the menu's label carries it. -->
        <div aria-hidden="true" class="px-3 pt-2 pb-2">
          <p class="text-sm font-semibold">{{ me()?.name ?? 'Unknown user' }}</p>
          <p class="text-2xs tracking-wide text-fg-muted uppercase">Demo role</p>
        </div>
        @for (option of roles; track option) {
          <button
            type="button"
            cdkMenuItemRadio
            [cdkMenuItemChecked]="option === role()"
            (cdkMenuItemTriggered)="roleChange.emit(option)"
            class="flex w-full items-center justify-between rounded-sm px-3 py-2 text-left hover:bg-row-hover focus:bg-row-hover focus:outline-none"
          >
            {{ labels[option] }}
            @if (option === role()) {
              <span aria-hidden="true" class="text-link">●</span>
            }
          </button>
        }
      </div>
    </ng-template>
  `,
})
export class UserMenu {
  readonly me = input<Me>();
  readonly role = input.required<Role>();
  readonly roleChange = output<Role>();

  protected readonly roles = ROLES;
  protected readonly labels: Record<Role, string> = {
    underwriter: 'Underwriter',
    viewer: 'Viewer',
  };
}
