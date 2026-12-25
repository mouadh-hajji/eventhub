
import { Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { EvenementsService } from '../../services/evenements';
import { ReservationsService } from '../../services/reservations';
import { SessionService } from '../../services/session';
import { Evenement } from '../../modeles/evenement';

@Component({
  selector: 'app-detail-evenement',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './detail-evenement.html',
  styleUrl: './detail-evenement.css'
})
export class DetailEvenement {

  id = input<number>();

  evenementsService = inject(EvenementsService);
  reservationsService = inject(ReservationsService);
  session = inject(SessionService);

  dateActuelle = new Date();

  evenement(): Evenement | undefined {
    return this.evenementsService.trouverParId(Number(this.id()));
  }

  placesDisponibles(): number {
    const evenement = this.evenement();

    if (!evenement) {
      return 0;
    }

    return evenement.capacite - evenement.placesReservees;
  }

  estInscrit(): boolean {
    const utilisateur = this.session.utilisateur();
    const evenement = this.evenement();

    if (!utilisateur || !evenement) {
      return false;
    }

    return this.reservationsService
      .trouverParUtilisateur(utilisateur.email)
      .some(r => r.evenementId === evenement.id);
  }

  pourcentageRemplissage(): number {
    const evenement = this.evenement();

    if (!evenement || evenement.capacite === 0) {
      return 0;
    }

    return Math.round(
      (evenement.placesReservees / evenement.capacite) * 100
    );
  }
}
