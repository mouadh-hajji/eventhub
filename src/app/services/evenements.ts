
import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS } from '../donnees/evenements';

@Injectable({
  providedIn: 'root'
})
export class EvenementsService {

  private listeEvenements = signal<Evenement[]>(this.charger());

  evenements = this.listeEvenements.asReadonly();

  constructor() {
    this.sauvegarder();
  }

  private charger(): Evenement[] {
    const donnees = localStorage.getItem('evenements');

    if (donnees) {
      const evenements = JSON.parse(donnees) as Evenement[];

      return evenements.map(e => ({
        ...e,
        date: new Date(e.date)
      }));
    }

    return EVENEMENTS;
  }

  private sauvegarder(): void {
    localStorage.setItem(
      'evenements',
      JSON.stringify(this.listeEvenements())
    );
  }

  trouverParId(id: number): Evenement | undefined {
    return this.listeEvenements().find(e => e.id === id);
  }

  ajouter(evenement: Evenement): void {
    this.listeEvenements.update(liste => [
      ...liste,
      evenement
    ]);
    this.sauvegarder();
  }

  modifier(id: number, evenementModifie: Evenement): void {
    this.listeEvenements.update(liste =>
      liste.map(e =>
        e.id === id ? evenementModifie : e
      )
    );
    this.sauvegarder();
  }

  supprimer(id: number): void {
    this.listeEvenements.update(liste =>
      liste.filter(e => e.id !== id)
    );
    this.sauvegarder();
  }
}
