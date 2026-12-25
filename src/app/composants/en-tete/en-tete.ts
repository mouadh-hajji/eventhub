import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionService } from '../../services/session';
import { ReservationsService } from '../../services/reservations';

@Component({
  selector: 'app-en-tete',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css'
})
export class EnTete {

  session = inject(SessionService);
  reservationsService = inject(ReservationsService);

  nombreReservations(): number {
    return this.reservationsService.reservations().length;
  }

  deconnecter(): void {
    this.session.deconnecter();
  }
}