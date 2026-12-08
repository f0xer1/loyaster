import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL, SILENT_ERROR } from '@core/http/api-config';
import { type Policy, type PolicyDraft } from '@shared/models/policy';
import { map, type Observable } from 'rxjs';

/** Writes are SILENT_ERROR: the store rolls back and reports the failure itself. */
const SILENT = { context: new HttpContext().set(SILENT_ERROR, true) };

@Injectable({ providedIn: 'root' })
export class PoliciesApi {
  readonly #http = inject(HttpClient);
  readonly #baseUrl = inject(API_BASE_URL);

  list(accountId: number): Observable<Policy[]> {
    return this.#http.get<Policy[]>(`${this.#baseUrl}/policies`, {
      params: { accountId, _sort: 'id' },
    });
  }

  create(draft: PolicyDraft): Observable<Policy> {
    return this.#http.post<Policy>(`${this.#baseUrl}/policies`, draft, SILENT);
  }

  update(id: number, draft: PolicyDraft): Observable<Policy> {
    return this.#http.patch<Policy>(`${this.#baseUrl}/policies/${id}`, draft, SILENT);
  }

  isPolicyNoUnique(policyNo: string, excludeId?: number): Observable<boolean> {
    const params: Record<string, string | number> = { policyNo };
    if (excludeId !== undefined) params['excludeId'] = excludeId;
    return this.#http
      .get<{ unique: boolean }>(`${this.#baseUrl}/policies/check-unique`, { params, ...SILENT })
      .pipe(map((response) => response.unique));
  }
}
