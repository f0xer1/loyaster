import { type Navigation } from '@angular/router';

const SECTION_STATE = 'section';

export interface SectionLink {
  readonly state: Readonly<Record<string, string>>;
  readonly scroll: 'manual';
}

export function toSection(id: string): SectionLink {
  return { state: { [SECTION_STATE]: id }, scroll: 'manual' };
}

export function sectionOf(navigation: Navigation | null): string | null {
  if (!navigation || navigation.id === 1 || navigation.trigger === 'popstate') return null;
  const section: unknown = navigation.extras.state?.[SECTION_STATE];
  return typeof section === 'string' ? section : null;
}
