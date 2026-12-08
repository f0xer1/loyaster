import { type Tone } from './tone';

interface GoalBase {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  /** [from, to]; equal values for a single target. */
  readonly target: readonly [number, number];
}

export interface RangeGoal extends GoalBase {
  readonly kind: 'range';
  readonly unit: '%';
  readonly lowerIsBetter: boolean;
  readonly min: number;
  readonly max: number;
  readonly bands: readonly { readonly upTo: number; readonly tone: Tone }[];
}

export interface ProgressGoal extends GoalBase {
  readonly kind: 'progress';
  readonly unit: '$';
}

export type PortfolioGoal = RangeGoal | ProgressGoal;
