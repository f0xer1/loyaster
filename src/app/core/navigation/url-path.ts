import { PRIMARY_OUTLET, type UrlSegmentGroup, type UrlTree } from '@angular/router';

/** The primary outlet path of a URL without query or fragment, e.g. `/accounts/103`. */
export function pathOf(tree: UrlTree): string {
  // Missing for the root URL `/`, although the index type does not say so.
  const primary = tree.root.children[PRIMARY_OUTLET] as UrlSegmentGroup | undefined;
  return `/${(primary?.segments ?? []).map((segment) => segment.path).join('/')}`;
}
