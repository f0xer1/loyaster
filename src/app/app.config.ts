import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { authInterceptor } from '@core/http/auth-interceptor';
import { errorInterceptor } from '@core/http/error-interceptor';
import { provideAppNavigation } from '@core/navigation/provide-navigation';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      // A new page starts at the top, Back and Forward restore the position, and a URL
      // fragment scrolls to its element. Navigations that only change state on the same
      // page (filters, sort, paging, tabs, the policy dialog) opt out with `scroll: 'manual'`.
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    provideAppNavigation(),
    // Order matters: auth runs first on the way out, errors are mapped on the way back.
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
  ],
};
