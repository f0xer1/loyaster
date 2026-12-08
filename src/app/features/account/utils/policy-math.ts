import { type Policy } from '@shared/models/policy';

export interface PolicyRow extends Policy {
  // null for new business (no expiring premium).
  readonly rateChange: number | null;
  readonly pending: boolean;
}

export interface PoliciesTotals {
  readonly count: number;
  readonly expiringTech: number;
  readonly expiringPremium: number;
  readonly renewalToTech: number;
  readonly renewalTech: number;
  readonly premium: number;
  readonly rateChange: number | null;
  readonly lossRatio: number | null;
}

export interface ExposureSlice {
  readonly lob: string;
  readonly share: number;
}

export function rateChange(premium: number, expiringPremium: number): number | null {
  return expiringPremium > 0 ? ((premium - expiringPremium) / expiringPremium) * 100 : null;
}

export function toRow(policy: Policy, pending: boolean): PolicyRow {
  return { ...policy, rateChange: rateChange(policy.premium, policy.expiringPremium), pending };
}

const sum = (policies: readonly Policy[], pick: (policy: Policy) => number): number =>
  policies.reduce((total, policy) => total + pick(policy), 0);

// Rate change: renewals only. Loss ratio: renewal-premium-weighted over policies with loss history.
export function computeTotals(policies: readonly Policy[]): PoliciesTotals {
  const renewals = policies.filter((policy) => policy.expiringPremium > 0);
  const withLosses = policies.filter((policy) => policy.lossRatio !== null);
  const weight = sum(withLosses, (policy) => policy.premium);
  return {
    count: policies.length,
    expiringTech: sum(policies, (policy) => policy.expiringTech),
    expiringPremium: sum(policies, (policy) => policy.expiringPremium),
    renewalToTech: sum(policies, (policy) => policy.renewalToTech),
    renewalTech: sum(policies, (policy) => policy.renewalTech),
    premium: sum(policies, (policy) => policy.premium),
    rateChange: rateChange(
      sum(renewals, (policy) => policy.premium),
      sum(renewals, (policy) => policy.expiringPremium),
    ),
    lossRatio:
      weight > 0
        ? sum(withLosses, (policy) => policy.premium * (policy.lossRatio ?? 0)) / weight
        : null,
  };
}

export function computeExposure(policies: readonly Policy[]): ExposureSlice[] {
  const total = sum(policies, (policy) => policy.premium);
  if (total <= 0) return [];
  const byLine = new Map<string, number>();
  for (const policy of policies) {
    byLine.set(policy.lob, (byLine.get(policy.lob) ?? 0) + policy.premium);
  }
  return [...byLine]
    .map(([lob, premium]) => ({ lob, share: (premium / total) * 100 }))
    .sort((a, b) => b.share - a.share);
}
