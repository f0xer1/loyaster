import { type Role } from './role';

export interface Me {
  readonly id: number;
  readonly name: string;
  readonly firstName: string;
  readonly initials: string;
  readonly role: Role;
  readonly openTasks: number;
}
