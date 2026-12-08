import { type PolicyRow } from '../data-access/policy-math';
import { filterPolicies, groupPolicies, POLICY_FILTER_PARAM, policyFilters } from './policy-view';

const row = (id: number, lob: string, status: 'Active' | 'Pending', policyNo: string) =>
  ({ id, lob, status, policyNo }) as PolicyRow;

const rows = [
  row(1, 'Marine Cargo', 'Active', '17030212'),
  row(2, 'Workers Comp', 'Pending', '9182371'),
  row(3, 'Umbrella', 'Active', '5274936'),
  row(4, 'Marine Cargo', 'Pending', 'E2E-1'),
];
const ids = (list: readonly PolicyRow[]) => list.map((item) => item.id);

describe('policy view', () => {
  it('offers the statuses and the lines the account has', () => {
    const [status, line] = policyFilters(rows);
    expect(status.choices.map((choice) => choice.label)).toEqual(['Active', 'Pending']);
    expect(line.choices.map((choice) => choice.label)).toEqual([
      'Marine Cargo',
      'Umbrella',
      'Workers Comp',
    ]);
  });

  it('searches by line or policy number', () => {
    expect(ids(filterPolicies(rows, 'marine', []))).toEqual([1, 4]);
    expect(ids(filterPolicies(rows, '9182', []))).toEqual([2]);
  });

  it('combines statuses as alternatives and status with line as both', () => {
    expect(ids(filterPolicies(rows, '', ['status:Active', 'status:Pending']))).toEqual([
      1, 2, 3, 4,
    ]);
    expect(ids(filterPolicies(rows, '', ['status:Pending', 'line:Marine Cargo']))).toEqual([4]);
  });

  it('groups by status or line and leaves out empty groups', () => {
    expect(groupPolicies(rows, 'status').map((group) => [group.label, ids(group.rows)])).toEqual([
      ['Active', [1, 3]],
      ['Pending', [2, 4]],
    ]);
    expect(groupPolicies([rows[0]], 'status').map((group) => group.label)).toEqual(['Active']);
    expect(groupPolicies(rows, 'line').map((group) => group.label)).toEqual([
      'Marine Cargo',
      'Umbrella',
      'Workers Comp',
    ]);
    expect(groupPolicies([], 'none')).toEqual([]);
  });

  it('keeps only valid filters from the URL', () => {
    expect(
      POLICY_FILTER_PARAM.parse('status:Active,status:Lost,line:,line:Umbrella,owner:Jane'),
    ).toEqual(['status:Active', 'line:Umbrella']);
  });
});
