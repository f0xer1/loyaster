import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '@core/http/api-config';
import { type WorkItem } from '@shared/models/work-item';
import { type Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WorkQueueApi {
  readonly #http = inject(HttpClient);
  readonly #baseUrl = inject(API_BASE_URL);

  list(): Observable<WorkItem[]> {
    return this.#http.get<WorkItem[]>(`${this.#baseUrl}/workQueue`, {
      params: { _sort: 'created', _order: 'desc' },
    });
  }
}
