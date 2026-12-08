import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ScrollMotion, SMOOTH_SCROLL_ATTR } from './scroll-motion';

describe('ScrollMotion', () => {
  let router: Router;
  let smooth: () => boolean;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', children: [] }])],
    });
    TestBed.inject(ScrollMotion);
    router = TestBed.inject(Router);
    const root = TestBed.inject(DOCUMENT).documentElement;
    smooth = () => root.hasAttribute(SMOOTH_SCROLL_ATTR);
  });

  it('animates only while the page stays the same', async () => {
    await router.navigateByUrl('/dashboard');
    expect(smooth()).toBe(false);

    await router.navigateByUrl('/dashboard?q=marine#my-accounts');
    expect(smooth()).toBe(true);

    await router.navigateByUrl('/accounts/103');
    expect(smooth()).toBe(false);

    // The link to the URL already shown: the router skips it but still scrolls.
    await router.navigateByUrl('/accounts/103');
    expect(smooth()).toBe(true);
  });
});
