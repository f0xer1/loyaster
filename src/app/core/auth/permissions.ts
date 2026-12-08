import { type Role } from '@shared/models/role';

/**
 * Templates and guards ask for a permission, never for a role, so adding a role or
 * changing what a viewer may do touches this map only.
 */
export type Permission = 'policy:write' | 'recommendation:apply' | 'message:reply';

export const ROLE_PERMISSIONS: Readonly<Record<Role, readonly Permission[]>> = {
  underwriter: ['policy:write', 'recommendation:apply', 'message:reply'],
  viewer: [],
};
