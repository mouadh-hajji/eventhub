import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SessionService } from '../../services/session';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  session = inject(SessionService);

  messageErreur = '';

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required]
  });

  connecter(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const email = this.form.value.email!;
    const motDePasse = this.form.value.motDePasse!;

    const resultat = this.session.connecter(email, motDePasse);

    if (resultat) {
      const retour = this.route.snapshot.queryParams['retour'] || '/evenements';
      this.router.navigateByUrl(retour);
    } else {
      this.messageErreur = 'Email ou mot de passe incorrect.';
    }
  }
}