import { Component, inject } from '@angular/core';
import { RoleService } from '@core/auth/role-service';
import { SessionStore } from '@core/auth/session-store';
import { ToastService } from '@core/toast/toast-service';
import { type Role } from '@shared/models/role';
import { Icon } from '@shared/ui/icon';
import { UserMenu } from './user-menu';

@Component({
  selector: 'app-top-bar',
  imports: [UserMenu, Icon],
  template: `
    <div class="border-b border-line">
      <div class="mx-auto flex max-w-page items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <p class="min-w-0 flex-1 text-lg font-semibold text-balance">
          @if (session.loading()) {
            <span
              aria-hidden="true"
              class="ghost inline-block h-5 w-80 max-w-full align-middle"
            ></span>
          } @else {
            {{ session.greeting() }}
          }
        </p>
        <label class="relative hidden md:block">
          <span class="sr-only">Global search (not available in this demo)</span>
          <ui-icon
            name="search"
            class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-fg-muted"
          />
          <input
            type="search"
            disabled
            placeholder="Search"
            title="Global search is not part of this demo"
            class="h-9 w-56 rounded-full border border-line bg-surface pr-4 pl-9 placeholder:text-fg-muted disabled:cursor-not-allowed lg:w-72 xl:w-96"
          />
        </label>
        <!-- Deferred to keep the CDK overlay out of the initial bundle; same-size placeholder avoids layout shift. -->
        @defer (on idle) {
          <app-user-menu
            [me]="session.me()"
            [role]="roles.role()"
            (roleChange)="changeRole($event)"
          />
        } @placeholder {
          <span
            aria-hidden="true"
            class="grid size-9 place-items-center rounded-full bg-primary-strong text-xs font-semibold text-on-primary"
            [class.animate-pulse]="session.loading()"
          >
            {{ session.me()?.initials }}
          </span>
        }
      </div>
    </div>
  `,
})
export class TopBar {
  protected readonly session = inject(SessionStore);
  protected readonly roles = inject(RoleService);
  readonly #toasts = inject(ToastService);

  protected changeRole(role: Role): void {
    if (role === this.roles.role()) return;
    this.roles.setRole(role);
    this.#toasts.info(
      role === 'viewer'
        ? 'Viewer mode: editing is disabled.'
        : 'Underwriter mode: editing is enabled.',
    );
  }
}
