import { Pipe, type PipeTransform } from '@angular/core';
import { formatMoney, type MoneyFormat } from '@shared/utils/format';

@Pipe({ name: 'money' })
export class MoneyPipe implements PipeTransform {
  transform(value: number | null | undefined, format: MoneyFormat = 'compact'): string {
    return value === null || value === undefined ? '—' : formatMoney(value, format);
  }
}
