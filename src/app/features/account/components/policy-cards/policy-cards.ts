import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { type LineOfBusiness } from '@shared/models/line-of-business';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { MoneyPipe } from '@shared/pipes/money-pipe';
import { Card, EmptyState, ErrorState, Icon, type IconName, Skeleton } from '@shared/ui';
import { ICONS } from '@shared/ui/icon/icons';
import { type PolicyRow } from '@features/account/utils/policy-math';
import { ACCENT_TEXT, FALLBACK_ICON } from './policy-cards.constants';
import { type PolicyCard } from './policy-cards.model';

@Component({
  selector: 'app-policy-cards',
  imports: [Card, EmptyState, ErrorState, Icon, Skeleton, MoneyPipe, DatePipe],
  templateUrl: './policy-cards.html',
})
export class PolicyCards {
  readonly state = input.required<LoadState<readonly PolicyRow[]>>();
  readonly lines = input<readonly LineOfBusiness[] | null>(null);

  protected readonly cards = computed<readonly PolicyCard[] | undefined>(() => {
    const rows = dataOf(this.state());
    if (!rows) return undefined;
    const byName = new Map((this.lines() ?? []).map((line) => [line.name, line]));
    return rows.map((policy) => {
      const line = byName.get(policy.lob);
      return {
        policy,
        icon: line && isIconName(line.icon) ? line.icon : FALLBACK_ICON,
        accent: ACCENT_TEXT[line?.accent ?? 'muted'],
      };
    });
  });
}

function isIconName(name: string): name is IconName {
  return name in ICONS;
}
