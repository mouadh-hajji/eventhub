import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { EvenementsService } from '../../services/evenements';

import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';

@Component({
  selector: 'app-liste-evenements',
  standalone: true,
  imports: [
    CarteEvenement,
    FormsModule,
    FiltreEvenementsPipe,
    TriEvenementsPipe
  ],
  templateUrl: './liste-evenements.html',
  styleUrl: './liste-evenements.css'
})
export class ListeEvenements {

  evenementsService = inject(EvenementsService);

  favoris: number[] = [];

  recherche = '';

  tri = 'date';

  categorie = '';

  gererFavori(id: number): void {
    if (this.favoris.includes(id)) {
      this.favoris = this.favoris.filter(f => f !== id);
    } else {
      this.favoris = [...this.favoris, id];
    }
  }
}