import { Component, input } from '@angular/core';
import { type ComplianceItem } from '@shared/models/account';
import { Icon } from '@shared/ui';

@Component({
  selector: 'app-compliance-list',
  imports: [Icon],
  templateUrl: './compliance-list.html',
})
export class ComplianceList {
  readonly items = input.required<readonly ComplianceItem[]>();
}
