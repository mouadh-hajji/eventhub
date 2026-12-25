import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'etatPlaces',
  standalone: true
})
export class EtatPlacesPipe implements PipeTransform {

  transform(places: number): string {

    if (places === 0) {
      return 'Complet';
    }

    if (places === 1) {
      return 'Dernière place';
    }

    if (places <= 5) {
      return `Plus que ${places} places`;
    }

    return `${places} places disponibles`;
  }
}