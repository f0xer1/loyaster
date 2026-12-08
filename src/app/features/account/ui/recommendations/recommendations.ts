import { Component, computed, input, output } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Recommendation } from '@shared/models/winnability';
import { Badge, Button, Card, ErrorState, Icon, Skeleton } from '@shared/ui';

@Component({
  selector: 'app-recommendations',
  imports: [Badge, Button, Card, ErrorState, Icon, Skeleton],
  templateUrl: './recommendations.html',
})
export class Recommendations {
  readonly state = input.required<LoadState<readonly Recommendation[]>>();
  readonly canApply = input(false);
  readonly apply = output<Recommendation>();

  protected readonly items = computed(() => dataOf(this.state()));
}
