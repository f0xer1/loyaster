import { type Policy } from '@shared/models/policy';
import { computeExposure, computeTotals } from './policy-math';

// The five Maritime Logistics policies from mock-api/seed.json.
const MARITIME: Policy[] = [
  {
    id: 5001,
    accountId: 103,
    policyNo: '17030212',
    lob: 'Marine Cargo',
    status: 'Active',
    effective: '2026-06-30',
    expiration: '2027-06-30',
    expiringTech: 587500,
    expiringPremium: 605000,
    renewalToTech: 610000,
    renewalTech: 620000,
    premium: 625000,
    lossRatio: 22,
  },
  {
    id: 5002,
    accountId: 103,
    policyNo: '4631092',
    lob: 'General Liability',
    status: 'Active',
    effective: '2026-06-30',
    expiration: '2027-06-30',
    expiringTech: 160000,
    expiringPremium: 165000,
    renewalToTech: 170000,
    renewalTech: 172500,
    premium: 175000,
    lossRatio: 55,
  },
  {
    id: 5003,
    accountId: 103,
    policyNo: '9182371',
    lob: 'Workers Comp',
    status: 'Pending',
    effective: null,
    expiration: null,
    expiringTech: 0,
    expiringPremium: 0,
    renewalToTech: 73500,
    renewalTech: 75000,
    premium: 75000,
    lossRatio: null,
  },
  {
    id: 5004,
    accountId: 103,
    policyNo: '7745120',
    lob: 'Property',
    status: 'Pending',
    effective: null,
    expiration: null,
    expiringTech: 0,
    expiringPremium: 0,
    renewalToTech: 63500,
    renewalTech: 64000,
    premium: 64829.83,
    lossRatio: null,
  },
  {
    id: 5005,
    accountId: 103,
    policyNo: '5274936',
    lob: 'Umbrella',
    status: 'Active',
    effective: '2026-03-13',
    expiration: '2027-03-13',
    expiringTech: 245000,
    expiringPremium: 250000,
    renewalToTech: 267500,
    renewalTech: 270000,
    premium: 275000,
    lossRatio: 78,
  },
];

describe('policy math', () => {
  it('computes the Maritime totals from the design document', () => {
    const totals = computeTotals(MARITIME);
    expect(totals).toMatchObject({
      count: 5,
      expiringTech: 992_500,
      expiringPremium: 1_020_000,
      renewalToTech: 1_184_500,
      renewalTech: 1_201_500,
    });
    expect(totals.premium).toBeCloseTo(1_214_829.83, 2);
    expect(totals.rateChange).toBeCloseTo(5.4, 1);
    expect(totals.lossRatio).toBeCloseTo(41.7, 1);
  });

  it('splits exposure across all lines, largest first', () => {
    const exposure = computeExposure(MARITIME).map((slice) => [
      slice.lob,
      Math.round(slice.share * 10) / 10,
    ]);
    expect(exposure).toEqual([
      ['Marine Cargo', 51.4],
      ['Umbrella', 22.6],
      ['General Liability', 14.4],
      ['Workers Comp', 6.2],
      ['Property', 5.3],
    ]);
  });
});
