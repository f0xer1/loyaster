/** One point of a time series; an empty label leaves that tick unlabelled. */
export interface TrendPoint {
  readonly label: string;
  readonly value: number;
}
