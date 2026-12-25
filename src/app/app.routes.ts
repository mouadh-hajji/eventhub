
import { Routes } from '@angular/router';

import { ListeEvenements } from './pages/liste-evenements/liste-evenements';
import { Connexion } from './pages/connexion/connexion';
import { authGuard } from './guards/auth-guard';
import { Introuvable } from './pages/introuvable/introuvable';

import { organisateurGuard } from './guards/organisateur-guard';
export const routes: Routes = [

  {
    path: '',
    redirectTo: 'evenements',
    pathMatch: 'full'
  },

  {
    path: 'evenements',
    component: ListeEvenements
  },

  {
    path: 'evenements/:id',
    loadComponent: () =>
      import('./pages/detail-evenement/detail-evenement')
        .then(m => m.DetailEvenement)
  },

  {
    path: 'connexion',
    component: Connexion
  },

  
{
  path: 'evenements/:id/reserver',
  loadComponent: () =>
    import('./pages/reservation/reservation')
      .then(m => m.Reservation),
  canActivate: [authGuard]
},

{
  path: 'ajouter-evenement',
  loadComponent: () =>
    import('./pages/ajouter-evenement/ajouter-evenement')
      .then(m => m.AjouterEvenement),
  canActivate: [authGuard, organisateurGuard]
},
  {
  path: '**',
  component: Introuvable
}

];
