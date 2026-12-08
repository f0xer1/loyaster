import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL, SILENT_ERROR } from '@core/http/api-config';
import { type Account } from '@shared/models/account';
import { type Message } from '@shared/models/message';
import { type Recommendation, type WinnabilityReport } from '@shared/models/winnability';
import { type Observable, shareReplay, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AccountApi {
  readonly #http = inject(HttpClient);
  readonly #baseUrl = inject(API_BASE_URL);
  readonly #details = new Map<number, Observable<Account>>();

  /**
   * One request per account for the resolver, the title and the page: the first caller
   * starts it, later callers get the cached result. A failed request is not cached.
   * The resolver reports failures itself, so the global toast is skipped.
   */
  detail(id: number): Observable<Account> {
    let detail$ = this.#details.get(id);
    if (!detail$) {
      detail$ = this.#http
        .get<Account>(`${this.#baseUrl}/accounts/${id}`, {
          context: new HttpContext().set(SILENT_ERROR, true),
        })
        .pipe(
          tap({ error: () => this.#details.delete(id) }),
          shareReplay({ bufferSize: 1, refCount: false }),
        );
      this.#details.set(id, detail$);
    }
    return detail$;
  }

  /** Called after a policy change, so the next visit shows fresh premium figures. */
  invalidate(id: number): void {
    this.#details.delete(id);
  }

  winnability(accountId: number): Observable<WinnabilityReport> {
    return this.#http.get<WinnabilityReport>(`${this.#baseUrl}/winnability/${accountId}`);
  }

  recommendations(accountId: number): Observable<Recommendation[]> {
    return this.#http.get<Recommendation[]>(`${this.#baseUrl}/recommendations`, {
      params: { accountId },
    });
  }

  applyRecommendation(id: number): Observable<Recommendation> {
    return this.#http.patch<Recommendation>(
      `${this.#baseUrl}/recommendations/${id}`,
      { applied: true },
      { context: new HttpContext().set(SILENT_ERROR, true) },
    );
  }

  messages(accountId: number): Observable<Message[]> {
    return this.#http.get<Message[]>(`${this.#baseUrl}/messages`, {
      params: { accountId, _sort: 'sentAt', _order: 'desc' },
    });
  }

  /** Returns the whole message: the reply is appended and the state becomes "responded". */
  reply(messageId: number, body: string): Observable<Message> {
    return this.#http.post<Message>(
      `${this.#baseUrl}/messages/${messageId}/replies`,
      { body },
      { context: new HttpContext().set(SILENT_ERROR, true) },
    );
  }
}
