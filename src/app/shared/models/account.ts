import { type TrendPoint } from './trend';
import { type Tone } from './tone';

export type IsoDate = string;
export type IsoDateTime = string;

export type AccountStatus = 'Active' | 'Under review';
export type Appetite = 'High' | 'Medium' | 'Cautious';
export type WinnabilityLevel = 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
export type LifecycleStep = 'Submitted' | 'Review' | 'Quote' | 'Bind' | 'Issue' | 'Renew';

export const ACCOUNT_STATUSES: readonly AccountStatus[] = ['Active', 'Under review'];
export const APPETITES: readonly Appetite[] = ['High', 'Medium', 'Cautious'];
export const LIFECYCLE_STEPS: readonly LifecycleStep[] = [
  'Submitted',
  'Review',
  'Quote',
  'Bind',
  'Issue',
  'Renew',
];

/** Fields shown in the "My accounts" table. */
export interface AccountRow {
  readonly id: number;
  readonly name: string;
  readonly segment: string;
  readonly line: string;
  readonly broker: string;
  readonly renewalDate: IsoDate;
  readonly premium: number;
  readonly ratedPremium: number;
  /** Percent, 0..100. */
  readonly lossRatio: number;
  readonly appetite: Appetite;
  readonly status: AccountStatus;
  readonly triage: number;
  readonly winnability: WinnabilityLevel;
}

export interface AttentionItem {
  readonly title: string;
  readonly detail: string;
  readonly action: string;
}

export interface ComplianceItem {
  readonly label: string;
  readonly done: boolean;
}

/** A risk the underwriter assessed on the account. */
export interface RiskItem {
  readonly label: string;
  readonly level: 'Low' | 'Medium' | 'High';
}

/** A file kept on the account: loss runs, surveys, signed forms. Size in bytes. */
export interface AccountDocument {
  readonly name: string;
  readonly size: number;
}

/** The same API resource as AccountRow, with the fields only the account page needs. */
export interface Account extends AccountRow {
  readonly underwriter: string;
  readonly winnabilityScore: number;
  readonly existingAccountNo: string;
  /** Street line and city line. */
  readonly address: readonly [string, string];
  readonly lifecycleStep: LifecycleStep;
  readonly lossRatioTarget: number;
  readonly premiumGrowth: {
    readonly yoy: number;
    readonly actual: number;
    readonly target: number;
  };
  readonly attention: readonly AttentionItem[];
  readonly compliance: readonly ComplianceItem[];
  readonly risks: readonly RiskItem[];
  /** Yearly loss ratio in percent, oldest first; the last point is now. */
  readonly lossRatioHistory: readonly TrendPoint[];
  /** Yearly written premium in dollars, oldest first; the last point is now. */
  readonly premiumHistory: readonly TrendPoint[];
  readonly documents: readonly AccountDocument[];
}

export interface NewsItem {
  readonly id: number;
  readonly title: string;
  readonly source: string;
  readonly publishedAt: IsoDateTime;
  readonly tone: Tone;
}
