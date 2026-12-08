import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { API_BASE_URL } from '@core/http/api-config';
import { type Me } from '@shared/models/me';
import { catchError, of, shareReplay } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SessionStore {
  readonly #http = inject(HttpClient);
  readonly #baseUrl = inject(API_BASE_URL);

  readonly me$ = this.#http.get<Me>(`${this.#baseUrl}/me`).pipe(
    // The error interceptor already showed a toast; fall back to the neutral greeting.
    catchError(() => of(null)),
    shareReplay({ bufferSize: 1, refCount: false }),
  );

  // undefined while loading, null when the request failed.
  readonly me = toSignal(this.me$);
  readonly loading = computed(() => this.me() === undefined);

  readonly greeting = computed(() => {
    const me = this.me();
    if (!me) return 'Welcome!';
    const tasks = me.openTasks === 1 ? '1 open task' : `${me.openTasks} open tasks`;
    return `Hi ${me.firstName}, welcome! You have ${tasks}.`;
  });
}
