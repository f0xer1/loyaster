import { type TrendPoint } from './trend';

export interface WinnabilityReport {
  readonly id: number;
  readonly accountId: number;
  readonly score: number;
  readonly marketAvg: number;
  readonly topCompetitor: number;
  readonly history: readonly TrendPoint[];
  /** Positive impact increases winnability, negative decreases it. */
  readonly factors: readonly { readonly name: string; readonly impact: number }[];
}

export interface Recommendation {
  readonly id: number;
  readonly accountId: number;
  readonly title: string;
  readonly detail: string;
  readonly applied: boolean;
}
