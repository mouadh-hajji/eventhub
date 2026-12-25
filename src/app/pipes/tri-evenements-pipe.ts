import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'triEvenements',
  standalone: true
})
export class TriEvenementsPipe implements PipeTransform {

  transform(evenements: Evenement[], tri: string): Evenement[] {

    if (tri === 'date') {
      return [...evenements].sort(
        (a, b) => a.date.getTime() - b.date.getTime()
      );
    }

    if (tri === 'places') {
      return [...evenements].sort(
        (a, b) =>
          (b.capacite - b.placesReservees) -
          (a.capacite - a.placesReservees)
      );
    }

    return evenements;
  }
}