import { Component, input } from '@angular/core';
import { Skeleton } from '@shared/ui';

@Component({
  selector: 'app-message-list-skeleton',
  imports: [Skeleton],
  templateUrl: './message-list-skeleton.html',
})
export class MessageListSkeleton {
  readonly toolbar = input(false);
}
