import { CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, input, output } from '@angular/core';
import { type Me } from '@shared/models/me';
import { type Role, ROLES } from '@shared/models/role';
import { Avatar, Menu, MenuItemRadio } from '@shared/ui';
import { MENU_POSITIONS, ROLE_OPTIONS } from './user-menu.constants';

@Component({
  selector: 'app-user-menu',
  imports: [CdkMenuTrigger, Menu, MenuItemRadio, Avatar],
  templateUrl: './user-menu.html',
})
export class UserMenu {
  readonly me = input<Me | null>();
  readonly role = input.required<Role>();
  readonly roleChange = output<Role>();

  protected readonly roles = ROLES;
  protected readonly options = ROLE_OPTIONS;
  protected readonly positions = MENU_POSITIONS;
}
