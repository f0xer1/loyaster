import { computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { pathOf } from '@core/navigation/url-path';

export function pendingPage() {
  const router = inject(Router);
  return computed(() => {
    const navigation = router.currentNavigation();
    if (!navigation) return false;
    const target = navigation.finalUrl ?? navigation.extractedUrl;
    return pathOf(target) !== pathOf(router.parseUrl(router.url));
  });
}
