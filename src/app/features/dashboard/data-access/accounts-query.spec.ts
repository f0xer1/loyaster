import { convertToParamMap, type Params } from '@angular/router';
import {
  type AccountsQuery,
  applyPatch,
  DEFAULT_ACCOUNTS_QUERY,
  nextSort,
  parseAccountsQuery,
  toQueryParams,
} from './accounts-query';

const parse = (params: Params): AccountsQuery => parseAccountsQuery(convertToParamMap(params));

/** Same as the router does with queryParamsHandling 'merge': null removes the key. */
const withoutNulls = (params: Record<string, string | null>): Params =>
  Object.fromEntries(Object.entries(params).filter(([, value]) => value !== null));

describe('accounts query', () => {
  it('parses defaults, ignores invalid values and round-trips', () => {
    expect(parse({})).toEqual(DEFAULT_ACCOUNTS_QUERY);

    expect(
      parse({ page: 'abc', size: '7', sort: 'hack', order: 'sideways', status: 'Lost,Active' }),
    ).toEqual({ ...DEFAULT_ACCOUNTS_QUERY, status: ['Active'] });

    const query = parse({
      q: ' marine ',
      status: 'Under review,Active',
      appetite: 'High',
      sort: 'premium',
      order: 'desc',
      page: '2',
      size: '20',
    });
    expect(query).toEqual({
      q: 'marine',
      status: ['Active', 'Under review'],
      appetite: ['High'],
      sort: 'premium',
      order: 'desc',
      page: 2,
      size: 20,
    });
    expect(parse(withoutNulls(toQueryParams(query)))).toEqual(query);

    expect(withoutNulls(toQueryParams(DEFAULT_ACCOUNTS_QUERY))).toEqual({});
  });

  it('returns to the first page when anything but the page changes', () => {
    const onPage3 = { ...DEFAULT_ACCOUNTS_QUERY, page: 3 };
    expect(applyPatch(onPage3, { q: 'cargo' }).page).toBe(1);
    expect(applyPatch(onPage3, { page: 4 }).page).toBe(4);
  });

  it('cycles a column through ascending, descending and unsorted', () => {
    const asc = { ...DEFAULT_ACCOUNTS_QUERY, ...nextSort(DEFAULT_ACCOUNTS_QUERY, 'premium') };
    expect(asc).toMatchObject({ sort: 'premium', order: 'asc' });
    const desc = { ...asc, ...nextSort(asc, 'premium') };
    expect(desc).toMatchObject({ sort: 'premium', order: 'desc' });
    expect(nextSort(desc, 'premium')).toEqual({ sort: null, order: 'asc' });
    expect(nextSort(desc, 'name')).toEqual({ sort: 'name', order: 'asc' });
  });
});
