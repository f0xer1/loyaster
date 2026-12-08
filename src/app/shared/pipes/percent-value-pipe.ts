import { Pipe, type PipeTransform } from '@angular/core';
import { formatPercent } from '@shared/utils/format';

@Pipe({ name: 'percentValue' })
export class PercentValuePipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return formatPercent(value ?? null);
  }
}
