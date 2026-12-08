import { Pipe, type PipeTransform } from '@angular/core';
import { formatPercent } from '@shared/utils/format';

/** For values already on the 0–100 scale; Angular's PercentPipe expects 0–1. */
@Pipe({ name: 'percentValue' })
export class PercentValuePipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return formatPercent(value ?? null);
  }
}
