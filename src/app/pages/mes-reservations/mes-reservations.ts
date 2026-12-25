
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { SessionService } from '../../services/session';
import { EvenementsService } from '../../services/evenements';
import { ReservationsService } from '../../services/reservations';
import { Reservation as ReservationModel } from '../../modeles/reservation';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})
export class Reservation {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  session = inject(SessionService);
  evenementsService = inject(EvenementsService);
  reservationsService = inject(ReservationsService);

  id = Number(this.route.snapshot.paramMap.get('id'));

  messageErreur = '';

  evenement = this.evenementsService.trouverParId(this.id);

  placesDisponibles(): number {
    if (!this.evenement) {
      return 0;
    }

    return this.evenement.capacite -
           this.evenement.placesReservees;
  }

  validerPlaces(control: AbstractControl): ValidationErrors | null {
    const nombre = Number(control.value);

    if (!control.value || !this.evenement) {
      return null;
    }

    if (nombre > this.placesDisponibles()) {
      return { placesInsuffisantes: true };
    }

    return null;
  }

  form = this.fb.group({
    nomComplet: [
      this.session.utilisateur()?.nom || '',
      [
        Validators.required,
        Validators.pattern(/^\s*\S+(?:\s+\S+)+\s*$/)
      ]
    ],

    telephone: ['', [
      Validators.required,
      Validators.pattern(/^[0-9]{8}$/)
    ]],

    nbPlaces: [1, [
      Validators.required,
      Validators.min(1),
      Validators.max(4),
      (control: AbstractControl) => this.validerPlaces(control)
    ]],

    reglement: [false, Validators.requiredTrue]
  });

  reserver(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (!this.evenement) {
      this.messageErreur = 'Événement introuvable.';
      return;
    }

    const nbPlaces = Number(this.form.value.nbPlaces);

    const utilisateur = this.session.utilisateur();

    if (!utilisateur) {
      return;
    }

    const reservation: ReservationModel = {
      id: Date.now(),
      evenementId: this.id,
      email: utilisateur.email,
      nbPlaces: nbPlaces,
      telephone: this.form.value.telephone!,
      dateReservation: new Date()
    };

    const resultat = this.reservationsService.ajouter(reservation);

    if (resultat) {
      this.router.navigate(['/mes-reservations']);
    } else {
      this.messageErreur = 'Impossible de confirmer la réservation.';
    }
  }
}
