import { toSection } from '@core/navigation/section-link';
import { type NavItem } from '../models/nav-item';

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Dashboard', icon: 'home', link: { path: '/dashboard', section: 'dashboard' } },
  {
    label: 'Accounts',
    icon: 'database',
    link: { path: '/dashboard', extras: toSection('my-accounts'), section: 'accounts' },
  },
  { label: 'Brokers', icon: 'users' },
  { label: 'Submissions', icon: 'file-input' },
  { label: 'Organizations', icon: 'building' },
  { label: 'Goals & Rules', icon: 'target' },
  { label: 'Admin', icon: 'key' },
];
