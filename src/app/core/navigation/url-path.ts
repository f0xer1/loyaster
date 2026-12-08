import { PRIMARY_OUTLET, type UrlSegmentGroup, type UrlTree } from '@angular/router';

export function pathOf(tree: UrlTree): string {
  const primary = tree.root.children[PRIMARY_OUTLET] as UrlSegmentGroup | undefined;
  return `/${(primary?.segments ?? []).map((segment) => segment.path).join('/')}`;
}
