import { inject } from '@angular/core';
import { type CanActivateFn, Router } from '@angular/router';
import { ToastService } from '@core/toast/toast-service';
import { type Permission } from './permissions';
import { RoleService } from './role-service';

export function roleGuard(permission: Permission, message: string): CanActivateFn {
  return (route) => {
    if (inject(RoleService).can(permission)) return true;
    inject(ToastService).error(message);
    const router = inject(Router);
    const parentPath = route.pathFromRoot
      .slice(0, -1)
      .flatMap((snapshot) => snapshot.url.map((segment) => segment.path));
    return router.createUrlTree(['/', ...parentPath], { queryParams: route.queryParams });
  };
}
