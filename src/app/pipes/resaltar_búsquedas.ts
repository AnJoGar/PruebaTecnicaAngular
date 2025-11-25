import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'resaltarBusquedas',
  standalone: true,
  pure: false
})
export class ResaltarBusquedas implements PipeTransform {
  transform(value: string, search: string): string {
    if (!value || !search) return value;

    const regex = new RegExp(search, 'gi');
    return value.replace(regex, match => `<mark>${match}</mark>`);
  }
}
