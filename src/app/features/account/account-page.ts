import { Component, input } from '@angular/core';

@Component({
  selector: 'app-account-page',
  template: `<h1 class="text-xl font-semibold">Account {{ id() }}</h1>`,
})
export class AccountPage {
  readonly id = input.required<string>();
}
