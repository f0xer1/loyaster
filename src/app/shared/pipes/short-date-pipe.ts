import { Pipe, type PipeTransform } from '@angular/core';
import { formatDate } from '@shared/utils/format';

@Pipe({ name: 'shortDate' })
export class ShortDatePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    return formatDate(value ?? null);
  }
}
