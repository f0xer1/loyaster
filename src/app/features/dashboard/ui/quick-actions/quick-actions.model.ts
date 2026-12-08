import { type QUICK_ACTIONS } from './quick-actions.constants';

export type QuickAction = (typeof QUICK_ACTIONS)[number];
