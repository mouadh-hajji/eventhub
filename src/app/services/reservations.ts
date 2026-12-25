
import { Injectable, signal, inject } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { EvenementsService } from './evenements';

@Injectable({
  providedIn: 'root'
})
export class ReservationsService {

  private listeReservations = signal<Reservation[]>(this.charger());

  reservations = this.listeReservations.asReadonly();

  private evenementsService = inject(EvenementsService);

  constructor() {
    this.sauvegarder();
  }

  private charger(): Reservation[] {
    const donnees = localStorage.getItem('reservations');

    if (donnees) {
      const reservations = JSON.parse(donnees) as Reservation[];

      return reservations.map(r => ({
        ...r,
        dateReservation: new Date(r.dateReservation)
      }));
    }

    return [];
  }

  private sauvegarder(): void {
    localStorage.setItem(
      'reservations',
      JSON.stringify(this.listeReservations())
    );
  }

  trouverParUtilisateur(email: string): Reservation[] {
    return this.listeReservations().filter(
      r => r.email === email
    );
  }

  ajouter(reservation: Reservation): boolean {

    const evenement = this.evenementsService.trouverParId(
      reservation.evenementId
    );

    if (!evenement) {
      return false;
    }

    const placesRestantes =
      evenement.capacite - evenement.placesReservees;

    if (reservation.nbPlaces > placesRestantes) {
      return false;
    }

    this.listeReservations.update(liste => [
      ...liste,
      reservation
    ]);

    this.sauvegarder();

    this.evenementsService.modifier(
      evenement.id,
      {
        ...evenement,
        placesReservees:
          evenement.placesReservees + reservation.nbPlaces
      }
    );

    return true;
  }

  annuler(id: number): void {

    const reservation = this.listeReservations().find(
      r => r.id === id
    );

    if (!reservation) {
      return;
    }

    this.listeReservations.update(liste =>
      liste.filter(r => r.id !== id)
    );

    this.sauvegarder();

    const evenement = this.evenementsService.trouverParId(
      reservation.evenementId
    );

    if (evenement) {
      this.evenementsService.modifier(
        evenement.id,
        {
          ...evenement,
          placesReservees:
            evenement.placesReservees - reservation.nbPlaces
        }
      );
    }
  }
}
