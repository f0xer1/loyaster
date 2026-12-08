import { Component, inject } from '@angular/core';
import { RoleService } from '@core/auth/role-service';
import { SessionStore } from '@core/auth/session-store';
import { ToastService } from '@core/toast/toast-service';
import { type Role } from '@shared/models/role';
import { Icon } from '@shared/ui/icon/icon';
import { UserMenu } from '../user-menu/user-menu';

@Component({
  selector: 'app-top-bar',
  imports: [UserMenu, Icon],
  templateUrl: './top-bar.html',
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
