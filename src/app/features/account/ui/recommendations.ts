import { Component, computed, input, output } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Recommendation } from '@shared/models/winnability';
import { Badge, Button, Card, ErrorState, Icon, Skeleton } from '@shared/ui';

@Component({
  selector: 'app-recommendations',
  imports: [Badge, Button, Card, ErrorState, Icon, Skeleton],
  template: `
    <ui-card tone="raised">
      <h3 class="mb-2 text-base font-bold text-success">AI-Powered Recommendations</h3>
      @let current = state();
      @switch (current.status) {
        @case ('error') {
          <ui-error-state [error]="current.error" />
        }
        @default {
          @if (items(); as list) {
            <ul class="grid gap-5">
              @for (item of list; track item.id) {
                <li class="grid items-center gap-x-5 gap-y-2 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <div>
                    <p>{{ item.title }}</p>
                    <p class="text-fg-muted">{{ item.detail }}</p>
                  </div>
                  @if (item.applied) {
                    <ui-badge tone="success">
                      <ui-icon name="check" [size]="12" />
                      Applied
                    </ui-badge>
                  } @else if (canApply()) {
                    <button
                      type="button"
                      uiButton
                      variant="success"
                      [attr.aria-label]="'Apply recommendation: ' + item.title"
                      (click)="apply.emit(item)"
                    >
                      Apply
                    </button>
                  }
                </li>
              } @empty {
                <li class="text-fg-muted">No recommendations for this account.</li>
              }
            </ul>
          } @else {
            <ui-skeleton>
              <div class="grid gap-5">
                @for (row of [1, 2]; track row) {
                  <div class="grid">
                    <span class="ghost my-0.5 h-4 w-1/2"></span>
                    <span class="ghost my-0.5 h-4"></span>
                    <span class="ghost my-0.5 h-4 w-2/3"></span>
                  </div>
                }
              </div>
            </ui-skeleton>
          }
        }
      }
    </ui-card>
  `,
})
export class Recommendations {
  readonly state = input.required<LoadState<readonly Recommendation[]>>();
  readonly canApply = input(false);
  readonly apply = output<Recommendation>();

  protected readonly items = computed(() => dataOf(this.state()));
}
