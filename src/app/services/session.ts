import { Injectable, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  private utilisateurActuel = signal<Utilisateur | null>(null);

  utilisateur = this.utilisateurActuel.asReadonly();

  connecte(): boolean {
    return this.utilisateurActuel() !== null;
  }

  connecter(email: string, motDePasse: string): boolean {

    if (email === 'etudiant@iset.tn' && motDePasse === 'etudiant123') {

      this.utilisateurActuel.set({
        email: 'etudiant@iset.tn',
        nom: 'Étudiant',
        role: 'etudiant'
      });

      return true;
    }

    if (email === 'club@iset.tn' && motDePasse === 'club123') {

      this.utilisateurActuel.set({
        email: 'club@iset.tn',
        nom: 'Organisateur',
        role: 'organisateur'
      });

      return true;
    }

    return false;
  }

  deconnecter(): void {
    this.utilisateurActuel.set(null);
  }

  estOrganisateur(): boolean {
    return this.utilisateurActuel()?.role === 'organisateur';
  }
}