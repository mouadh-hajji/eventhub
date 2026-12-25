
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { Router } from '@angular/router';

import { EvenementsService } from '../../services/evenements';
import { Evenement } from '../../modeles/evenement';

function dateFuture(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null;
  }

  const date = new Date(control.value);

  if (date <= new Date()) {
    return { dateFuture: true };
  }

  return null;
}

@Component({
  selector: 'app-ajouter-evenement',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './ajouter-evenement.html',
  styleUrl: './ajouter-evenement.css'
})
export class AjouterEvenement {

  private fb = inject(FormBuilder);
  private router = inject(Router);

  evenementsService = inject(EvenementsService);

  messageErreur = '';

  form = this.fb.group({
    titre: ['', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(60)
    ]],

    description: ['', [
      Validators.required,
      Validators.minLength(20)
    ]],

    categorie: ['atelier', Validators.required],

    club: ['', Validators.required],

    lieu: ['', Validators.required],

    date: ['', [
      Validators.required,
      dateFuture
    ]],

    capacite: [5, [
      Validators.required,
      Validators.min(5),
      Validators.pattern(/^[0-9]+$/)
    ]],

    gratuit: [false]
  });

  ajouter(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valeurs = this.form.getRawValue();

    const nouvelEvenement: Evenement = {
      id: Date.now(),
      titre: valeurs.titre!,
      description: valeurs.description!,
      categorie: valeurs.categorie as Evenement['categorie'],
      club: valeurs.club!,
      lieu: valeurs.lieu!,
      date: new Date(valeurs.date!),
      capacite: Number(valeurs.capacite),
      placesReservees: 0,
      gratuit: valeurs.gratuit!
    };

    this.evenementsService.ajouter(nouvelEvenement);

    this.router.navigate(['/evenements', nouvelEvenement.id]);
  }
}
