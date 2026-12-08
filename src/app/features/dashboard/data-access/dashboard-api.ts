import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '@core/http/api-config';
import { type NewsItem } from '@shared/models/account';
import { type PortfolioGoal } from '@shared/models/portfolio-goal';
import { type Observable } from 'rxjs';

/** Read-only side blocks of the dashboard; no store needed, the page reads them once. */
@Injectable({ providedIn: 'root' })
export class DashboardApi {
  readonly #http = inject(HttpClient);
  readonly #baseUrl = inject(API_BASE_URL);

  goals(): Observable<PortfolioGoal[]> {
    return this.#http.get<PortfolioGoal[]>(`${this.#baseUrl}/portfolioGoals`);
  }

  news(): Observable<NewsItem[]> {
    return this.#http.get<NewsItem[]>(`${this.#baseUrl}/news`, {
      params: { _sort: 'publishedAt', _order: 'desc' },
    });
  }
}
