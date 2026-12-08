import { CdkMenu, CdkMenuItemRadio, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, input, output } from '@angular/core';
import { type Me } from '@shared/models/me';
import { type Role, ROLES } from '@shared/models/role';

@Component({
  selector: 'app-user-menu',
  imports: [CdkMenuTrigger, CdkMenu, CdkMenuItemRadio],
  templateUrl: './user-menu.html',
})
export class UserMenu {
  readonly me = input<Me | null>();
  readonly role = input.required<Role>();
  readonly roleChange = output<Role>();

  protected readonly roles = ROLES;
  protected readonly labels: Record<Role, string> = {
    underwriter: 'Underwriter',
    viewer: 'Viewer',
  };
}
