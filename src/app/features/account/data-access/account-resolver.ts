import { inject } from '@angular/core';
import { type ResolveFn, RedirectCommand, Router } from '@angular/router';
import { QueryMemory } from '@core/navigation/query-memory';
import { ToastService } from '@core/toast/toast-service';
import { type Account } from '@shared/models/account';
import { isApiError } from '@shared/models/api-error';
import { catchError, map, of } from 'rxjs';
import { AccountApi } from './account-api';
import { AccountDetailStore } from './account-detail-store';
import { PoliciesStore } from './policies-store';

/**
 * Loads the account before the page is shown, so the page never renders half empty.
 * The other blocks start loading at the same time instead of after it; the page shows
 * their skeletons until they arrive. Unknown or invalid ids go back to the dashboard.
 */
export const accountResolver: ResolveFn<Account> = (route) => {
  const router = inject(Router);
  const toasts = inject(ToastService);
  const toDashboard = new RedirectCommand(
    router.createUrlTree(['/dashboard'], {
      queryParams: inject(QueryMemory).forPath('/dashboard'),
    }),
  );
  const id = Number(route.paramMap.get('id'));

  if (!Number.isInteger(id) || id <= 0) {
    toasts.error('Account not found.');
    return toDashboard;
  }

  inject(PoliciesStore).load(id);
  inject(AccountDetailStore).setAccount(id);

  return inject(AccountApi)
    .detail(id)
    .pipe(
      catchError((error: unknown) => {
        const notFound = isApiError(error) && error.kind === 'not-found';
        toasts.error(
          notFound
            ? `Account ${id} was not found.`
            : isApiError(error)
              ? error.message
              : 'Account could not be loaded.',
        );
        return of(toDashboard);
      }),
    );
};

/** Browser tab title from the same cached request: no second HTTP call. */
export const accountTitleResolver: ResolveFn<string> = (route) =>
  inject(AccountApi)
    .detail(Number(route.paramMap.get('id')))
    .pipe(
      map((account) => account.name),
      catchError(() => of('Account')),
    );
