import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { WORK_QUEUE_TABS, type WorkItem, type WorkQueueTab } from '@shared/models/work-item';
import { keepPrevious, toLoadState } from '@shared/utils/to-load-state';
import { map, startWith, Subject, switchMap } from 'rxjs';
import { WorkQueueApi } from './work-queue-api';

export interface QueueTabView {
  readonly id: WorkQueueTab;
  readonly label: string;
  /** Null until the items have loaded, so the tabs do not show a misleading (0). */
  readonly count: number | null;
}

const DEFAULT_TAB: WorkQueueTab = 'assigned';

export function parseTab(raw: string | null): WorkQueueTab {
  return WORK_QUEUE_TABS.find((tab) => tab.id === raw)?.id ?? DEFAULT_TAB;
}

/**
 * Work Queue: one request for all items; tabs and counters are derived on the client
 * (23 rows). The selected tab lives in the URL, read here independently of AccountsStore.
 */
@Injectable()
export class WorkQueueStore {
  readonly #api = inject(WorkQueueApi);
  readonly #router = inject(Router);
  readonly #reload$ = new Subject<void>();

  readonly tab = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map((params) => parseTab(params.get('tab')))),
    { requireSync: true },
  );

  readonly state = toSignal(
    this.#reload$.pipe(
      startWith(undefined),
      switchMap(() => this.#api.list().pipe(toLoadState())),
      keepPrevious(),
    ),
    { requireSync: true },
  );

  readonly #items = computed(() => dataOf(this.state()) ?? []);

  readonly tabs = computed<QueueTabView[]>(() => {
    const loaded = dataOf(this.state()) !== undefined;
    const counts = new Map<WorkQueueTab, number>();
    for (const item of this.#items()) counts.set(item.queue, (counts.get(item.queue) ?? 0) + 1);
    return WORK_QUEUE_TABS.map((tab) => ({
      ...tab,
      count: loaded ? (counts.get(tab.id) ?? 0) : null,
    }));
  });

  /** The table state for the selected tab: same status, rows filtered. */
  readonly tabState = computed<LoadState<readonly WorkItem[]>>(() => {
    const state = this.state();
    const tab = this.tab();
    const pick = (items: readonly WorkItem[]) => items.filter((item) => item.queue === tab);
    switch (state.status) {
      case 'success':
        return { status: 'success', data: pick(state.data) };
      case 'loading':
        return state.previous ? { status: 'loading', previous: pick(state.previous) } : state;
      case 'error':
        return state.previous
          ? { status: 'error', error: state.error, previous: pick(state.previous) }
          : state;
    }
  });

  selectTab(tab: WorkQueueTab): void {
    void this.#router.navigate([], {
      queryParams: { tab: tab === DEFAULT_TAB ? null : tab },
      queryParamsHandling: 'merge',
      scroll: 'manual',
    });
  }

  reload(): void {
    this.#reload$.next();
  }
}
