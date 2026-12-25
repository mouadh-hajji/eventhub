import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'filtreEvenements',
  standalone: true
})
export class FiltreEvenementsPipe implements PipeTransform {

  transform(evenements: Evenement[], recherche: string): Evenement[] {
    if (!recherche) {
      return evenements;
    }

    const texte = recherche.toLowerCase();

    return evenements.filter(e =>
      e.titre.toLowerCase().includes(texte) ||
      e.club.toLowerCase().includes(texte)
    );
  }
}