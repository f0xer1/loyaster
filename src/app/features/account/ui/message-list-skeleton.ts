import { Component, input } from '@angular/core';
import { Skeleton } from '@shared/ui';

@Component({
  selector: 'app-message-list-skeleton',
  imports: [Skeleton],
  template: `
    <ui-skeleton>
      @if (toolbar()) {
        <div class="mb-4 flex flex-wrap gap-2">
          <span class="ghost h-7 w-56"></span>
          <span class="ghost h-7 w-20"></span>
          <span class="ghost h-7 w-20"></span>
        </div>
      }
      <div class="grid gap-4 lg:grid-cols-2">
        @for (group of [1, 2]; track group) {
          <div class="grid content-start gap-4">
            <span class="ghost my-0.5 h-4 w-32"></span>
            <div class="ghost h-64 rounded-lg"></div>
            <div class="ghost h-52 rounded-lg"></div>
          </div>
        }
      </div>
    </ui-skeleton>
  `,
})
export class MessageListSkeleton {
  readonly toolbar = input(false);
}
