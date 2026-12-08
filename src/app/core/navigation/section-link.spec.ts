import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { sectionOf, toSection } from './section-link';

describe('sectionOf', () => {
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', children: [] }])],
    });
    router = TestBed.inject(Router);
  });

  async function sectionAfter(navigate: () => Promise<boolean>): Promise<string | null> {
    const end = firstValueFrom(router.events.pipe(filter((e) => e instanceof NavigationEnd)));
    let section: string | null = null;
    const sub = router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      section = sectionOf(router.currentNavigation());
    });
    await navigate();
    await end;
    sub.unsubscribe();
    return section;
  }

  it('reads the target of a click, never of the first navigation (a reload)', async () => {
    const extras = toSection('my-accounts');
    expect(await sectionAfter(() => router.navigateByUrl('/dashboard', extras))).toBeNull();
    expect(await sectionAfter(() => router.navigateByUrl('/accounts/103'))).toBeNull();
    expect(await sectionAfter(() => router.navigateByUrl('/dashboard', extras))).toBe(
      'my-accounts',
    );
  });
});
