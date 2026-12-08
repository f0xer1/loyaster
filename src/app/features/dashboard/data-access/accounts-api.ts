import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '@core/http/api-config';
import { type AccountRow } from '@shared/models/account';
import { type Page } from '@shared/models/page';
import { map, type Observable } from 'rxjs';
import { type AccountsQuery } from './accounts-query';

/** The only place that knows json-server's query syntax (_sort, _page, X-Total-Count). */
@Injectable({ providedIn: 'root' })
export class AccountsApi {
  readonly #http = inject(HttpClient);
  readonly #baseUrl = inject(API_BASE_URL);

  list(query: AccountsQuery): Observable<Page<AccountRow>> {
    let params = new HttpParams().set('_page', query.page).set('_limit', query.size);
    if (query.q) params = params.set('q', query.q);
    for (const status of query.status) params = params.append('status', status);
    for (const appetite of query.appetite) params = params.append('appetite', appetite);
    if (query.sort) params = params.set('_sort', query.sort).set('_order', query.order);

    return this.#http
      .get<AccountRow[]>(`${this.#baseUrl}/accounts`, { params, observe: 'response' })
      .pipe(
        map((response) => {
          const items = response.body ?? [];
          return { items, total: Number(response.headers.get('X-Total-Count') ?? items.length) };
        }),
      );
  }
}
