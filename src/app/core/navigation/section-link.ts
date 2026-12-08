import { type Navigation } from '@angular/router';

const SECTION_STATE = 'section';

export interface SectionLink {
  readonly state: Readonly<Record<string, string>>;
  readonly scroll: 'manual';
}

/**
 * Link extras that scroll to an element of the target page. The id travels in navigation state,
 * not in the URL, so a reload or a shared link opens the page at the top.
 */
export function toSection(id: string): SectionLink {
  return { state: { [SECTION_STATE]: id }, scroll: 'manual' };
}

/** Clicks only: the first navigation (a reload restores history.state) and Back/Forward keep their own position. */
export function sectionOf(navigation: Navigation | null): string | null {
  if (!navigation || navigation.id === 1 || navigation.trigger === 'popstate') return null;
  const section: unknown = navigation.extras.state?.[SECTION_STATE];
  return typeof section === 'string' ? section : null;
}
