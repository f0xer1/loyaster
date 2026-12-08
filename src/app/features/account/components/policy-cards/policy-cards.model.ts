import { type IconName } from '@shared/ui';
import { type PolicyRow } from '@features/account/utils/policy-math';

export interface PolicyCard {
  readonly policy: PolicyRow;
  readonly icon: IconName;
  readonly accent: string;
}
