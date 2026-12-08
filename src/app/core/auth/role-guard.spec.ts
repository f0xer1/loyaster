import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ToastService } from '@core/toast/toast-service';
import { roleGuard } from './role-guard';
import { RoleService } from './role-service';

@Component({ template: 'page' })
class Page {}

describe('roleGuard', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'accounts/:id',
            component: Page,
            children: [
              {
                path: 'policies/new',
                component: Page,
                canActivate: [roleGuard('policy:write', 'Viewers cannot edit policies.')],
              },
            ],
          },
        ]),
      ],
    });
  });

  it('redirects a viewer away from the policy form', async () => {
    TestBed.inject(RoleService).setRole('viewer');
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/accounts/103/policies/new?policyGroup=line');

    expect(TestBed.inject(Router).url).toBe('/accounts/103?policyGroup=line');
    expect(TestBed.inject(ToastService).toasts()[0]?.message).toBe('Viewers cannot edit policies.');
  });

  it('lets an underwriter open the form', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/accounts/103/policies/new');

    expect(TestBed.inject(Router).url).toBe('/accounts/103/policies/new');
  });
});
