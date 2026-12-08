import { type ParamMap } from '@angular/router';
import {
  ACCOUNT_STATUSES,
  type AccountStatus,
  type Appetite,
  APPETITES,
} from '@shared/models/account';

export const ACCOUNT_SORT_KEYS = [
  'name',
  'line',
  'broker',
  'renewalDate',
  'premium',
  'ratedPremium',
  'lossRatio',
  'appetite',
  'status',
  'triage',
  'winnabilityScore',
] as const;

export type AccountSortKey = (typeof ACCOUNT_SORT_KEYS)[number];

export const ACCOUNT_GROUP_KEYS = ['status', 'line', 'appetite'] as const;
export type AccountGroupKey = (typeof ACCOUNT_GROUP_KEYS)[number];
export type SortOrder = 'asc' | 'desc';
export const PAGE_SIZES = [10, 20, 50] as const;

export interface AccountsQuery {
  readonly q: string;
  readonly status: readonly AccountStatus[];
  readonly appetite: readonly Appetite[];
  readonly sort: AccountSortKey | null;
  readonly order: SortOrder;
  readonly page: number;
  readonly size: number;
}

export const DEFAULT_ACCOUNTS_QUERY: AccountsQuery = {
  q: '',
  status: [],
  appetite: [],
  sort: null,
  order: 'asc',
  page: 1,
  size: PAGE_SIZES[0],
};

/** Hand-edited or stale URLs fall back to defaults instead of breaking the page. */
export function parseAccountsQuery(params: ParamMap): AccountsQuery {
  const sort = params.get('sort');
  const page = Number(params.get('page'));
  const size = Number(params.get('size'));
  return {
    q: (params.get('q') ?? '').trim(),
    status: pickList(params.get('status'), ACCOUNT_STATUSES),
    appetite: pickList(params.get('appetite'), APPETITES),
    sort: ACCOUNT_SORT_KEYS.find((key) => key === sort) ?? null,
    order: params.get('order') === 'desc' ? 'desc' : 'asc',
    page: Number.isInteger(page) && page >= 1 ? page : DEFAULT_ACCOUNTS_QUERY.page,
    size: PAGE_SIZES.find((allowed) => allowed === size) ?? DEFAULT_ACCOUNTS_QUERY.size,
  };
}

/** Read separately: grouping the loaded page never refetches or resets it. */
export function parseAccountsGroup(params: ParamMap): AccountGroupKey | null {
  const group = params.get('group');
  return ACCOUNT_GROUP_KEYS.find((key) => key === group) ?? null;
}

export type AccountsQueryParams = Record<keyof AccountsQuery, string | null>;

/** Defaults become null so 'merge' removes them and the URL stays clean. */
export function toQueryParams(query: AccountsQuery): AccountsQueryParams {
  const d = DEFAULT_ACCOUNTS_QUERY;
  return {
    q: query.q || null,
    status: query.status.length ? query.status.join(',') : null,
    appetite: query.appetite.length ? query.appetite.join(',') : null,
    sort: query.sort,
    order: query.sort && query.order !== d.order ? query.order : null,
    page: query.page !== d.page ? String(query.page) : null,
    size: query.size !== d.size ? String(query.size) : null,
  };
}

export function isSameQuery(a: AccountsQuery, b: AccountsQuery): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function applyPatch(query: AccountsQuery, patch: Partial<AccountsQuery>): AccountsQuery {
  const next = { ...query, ...patch };
  return 'page' in patch ? next : { ...next, page: 1 };
}

export function nextSort(
  query: AccountsQuery,
  key: AccountSortKey,
): Pick<AccountsQuery, 'sort' | 'order'> {
  if (query.sort !== key) return { sort: key, order: 'asc' };
  if (query.order === 'asc') return { sort: key, order: 'desc' };
  return { sort: null, order: 'asc' };
}

function pickList<T extends string>(raw: string | null, allowed: readonly T[]): T[] {
  const values = new Set((raw ?? '').split(','));
  return allowed.filter((value) => values.has(value));
}
