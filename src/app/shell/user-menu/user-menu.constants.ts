import { type ConnectedPosition } from '@angular/cdk/overlay';
import { type Role } from '@shared/models/role';

export const ROLE_OPTIONS: Record<Role, { readonly label: string; readonly hint: string }> = {
  underwriter: { label: 'Underwriter', hint: 'Can add and edit policies' },
  viewer: { label: 'Viewer', hint: 'Read only' },
};

export const MENU_POSITIONS: ConnectedPosition[] = [
  { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 8 },
  { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -8 },
];
