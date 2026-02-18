import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'century'
})
export class CenturyPipe implements PipeTransform {
  transform(year: number): string {
    if (!year) return '';
    const century = Math.ceil(year / 100);
    return `Родился в ${century} веке нашей эры`;
  }
}
