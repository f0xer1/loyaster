import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-md py-24 text-center">
      <h1 class="text-xl font-semibold">Page not found</h1>
      <p class="mt-2 text-fg-muted">The page you are looking for does not exist.</p>
      <a routerLink="/dashboard" class="mt-6 inline-block">Back to dashboard</a>
    </section>
  `,
})
export class NotFoundPage {}
