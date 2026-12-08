import { type IconName } from '@shared/ui/icons';

export interface NavLink {
  readonly path: string;
  readonly fragment?: string;
  readonly section: string;
}

export interface NavItem {
  readonly label: string;
  readonly icon: IconName;
  readonly link?: NavLink;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Dashboard', icon: 'home', link: { path: '/dashboard', section: 'dashboard' } },
  {
    label: 'Accounts',
    icon: 'database',
    link: { path: '/dashboard', fragment: 'my-accounts', section: 'accounts' },
  },
  { label: 'Brokers', icon: 'users' },
  { label: 'Submissions', icon: 'file-input' },
  { label: 'Organizations', icon: 'building' },
  { label: 'Goals & Rules', icon: 'target' },
  { label: 'Admin', icon: 'key' },
];
