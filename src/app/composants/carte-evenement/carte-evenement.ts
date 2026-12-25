
import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Evenement } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-carte-evenement',
  standalone: true,
  imports: [DatePipe, EtatPlacesPipe, RouterLink],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {

  evenement = input.required<Evenement>();

  favoriChange = output<number>();

  placesDisponibles(): number {
    return this.evenement().capacite -
           this.evenement().placesReservees;
  }

  estTermine(): boolean {
    return this.evenement().date < new Date();
  }

  ajouterFavori(): void {
    this.favoriChange.emit(this.evenement().id);
  }
}
