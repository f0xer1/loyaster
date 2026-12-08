import { type IconName } from '@shared/ui/icons';

export interface NavLink {
  /** Page path. Links come back with the query this page was left with (QueryMemory). */
  readonly path: string;
  /** Element id on that page to scroll to. */
  readonly fragment?: string;
  /** First URL segment of the pages this item is current for. */
  readonly section: string;
}

export interface NavItem {
  readonly label: string;
  readonly icon: IconName;
  /** Missing for sections that are outside the scope of this demo. */
  readonly link?: NavLink;
}

/**
 * "Accounts" has no list page of its own: the list is "My accounts" on the dashboard, so
 * the item scrolls there. It is the current item on account pages (`/accounts/:id`).
 */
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
