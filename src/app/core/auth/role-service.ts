import { Injectable, signal } from '@angular/core';
import { type Role, ROLES } from '@shared/models/role';

const STORAGE_KEY = 'uw.role';

/**
 * Current mock role. This is the only app-wide state: the session belongs to the
 * application, not to a feature. Persisted in localStorage so a reload keeps it.
 */
@Injectable({ providedIn: 'root' })
export class RoleService {
  readonly #role = signal<Role>(readStoredRole());
  readonly role = this.#role.asReadonly();

  setRole(role: Role): void {
    this.#role.set(role);
    localStorage.setItem(STORAGE_KEY, role);
  }
}

function readStoredRole(): Role {
  const stored = localStorage.getItem(STORAGE_KEY);
  return ROLES.find((role) => role === stored) ?? 'underwriter';
}
