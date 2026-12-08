import { type Role } from '@shared/models/role';

export type Permission = 'policy:write' | 'recommendation:apply' | 'message:reply';

export const ROLE_PERMISSIONS: Readonly<Record<Role, readonly Permission[]>> = {
  underwriter: ['policy:write', 'recommendation:apply', 'message:reply'],
  viewer: [],
};
