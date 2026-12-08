import { type IsoDate } from './account';

export type PolicyStatus = 'Active' | 'Pending';

export const POLICY_STATUSES: readonly PolicyStatus[] = ['Active', 'Pending'];

export const LINES_OF_BUSINESS: readonly string[] = [
  'Marine Cargo',
  'General Liability',
  'Workers Comp',
  'Property',
  'Umbrella',
  'Cyber Liability',
];

export interface Policy {
  readonly id: number;
  readonly accountId: number;
  readonly policyNo: string;
  readonly lob: string;
  readonly status: PolicyStatus;
  readonly effective: IsoDate | null;
  readonly expiration: IsoDate | null;
  readonly expiringTech: number;
  readonly expiringPremium: number;
  readonly renewalToTech: number;
  readonly renewalTech: number;
  readonly premium: number;
  readonly lossRatio: number | null;
}

export type PolicyDraft = Omit<Policy, 'id'>;
