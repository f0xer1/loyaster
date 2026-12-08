import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { API_BASE_URL } from '@core/http/api-config';
import { type Me } from '@shared/models/me';
import { catchError, of, shareReplay } from 'rxjs';

/** Current user, fetched once per app session and shared by every consumer. */
@Injectable({ providedIn: 'root' })
export class SessionStore {
  readonly #http = inject(HttpClient);
  readonly #baseUrl = inject(API_BASE_URL);

  readonly me$ = this.#http.get<Me>(`${this.#baseUrl}/me`).pipe(
    // The error interceptor has already shown a toast; the header falls back to a
    // neutral greeting instead of breaking the shell.
    catchError(() => of(undefined)),
    shareReplay({ bufferSize: 1, refCount: false }),
  );

  readonly me = toSignal(this.me$);

  readonly greeting = computed(() => {
    const me = this.me();
    if (!me) return 'Welcome!';
    const tasks = me.openTasks === 1 ? '1 open task' : `${me.openTasks} open tasks`;
    return `Hi ${me.firstName}, welcome! You have ${tasks}.`;
  });
}
