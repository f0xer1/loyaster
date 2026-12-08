import { Pipe, type PipeTransform } from '@angular/core';
import { formatFileSize } from '@shared/utils/format';

@Pipe({ name: 'fileSize' })
export class FileSizePipe implements PipeTransform {
  transform(bytes: number): string {
    return formatFileSize(bytes);
  }
}
