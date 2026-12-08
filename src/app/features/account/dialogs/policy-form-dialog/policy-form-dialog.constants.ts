import { type FieldName } from './policy-form-dialog.model';

export const MONEY_FIELDS = [
  'expiringTech',
  'expiringPremium',
  'renewalToTech',
  'renewalTech',
  'premium',
] as const satisfies readonly FieldName[];
