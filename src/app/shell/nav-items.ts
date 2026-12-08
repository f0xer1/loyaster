import { type IconName } from '@shared/ui/icons';

export interface NavItem {
  readonly label: string;
  readonly icon: IconName;
  /** Missing for sections that are outside the scope of this demo. */
  readonly link?: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Dashboard', icon: 'home', link: '/dashboard' },
  { label: 'Accounts', icon: 'database', link: '/accounts' },
  { label: 'Brokers', icon: 'users' },
  { label: 'Submissions', icon: 'file-input' },
  { label: 'Organizations', icon: 'building' },
  { label: 'Goals & Rules', icon: 'target' },
  { label: 'Admin', icon: 'key' },
];
