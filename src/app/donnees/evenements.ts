
import { Evenement } from '../modeles/evenement';

export const EVENEMENTS: Evenement[] = [
  {
    id: 1,
    titre: 'Atelier Angular 22',
    description: 'Un atelier pratique pour apprendre à développer des applications avec Angular 22.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date('2026-12-27T09:00:00'),
    lieu: 'Salle informatique A1',
    capacite: 30,
    placesReservees: 15,
    gratuit: true
  },
  {
    id: 2,
    titre: 'Conférence Cybersécurité',
    description: 'Découvrez les nouvelles menaces informatiques et les méthodes de protection.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date('2026-12-28T10:00:00'),
    lieu: 'Amphithéâtre',
    capacite: 50,
    placesReservees: 50,
    gratuit: true
  },
  {
    id: 3,
    titre: 'Compétition Robotique',
    description: 'Une compétition entre étudiants autour de la programmation des robots.',
    categorie: 'competition',
    club: 'Club Robotique',
    date: new Date('2026-12-29T14:00:00'),
    lieu: 'Laboratoire robotique',
    capacite: 20,
    placesReservees: 19,
    gratuit: false
  },
  {
    id: 4,
    titre: 'Sortie à Sidi Bou Said',
    description: 'Une sortie culturelle pour découvrir le village de Sidi Bou Said.',
    categorie: 'sortie',
    club: 'Club Culture',
    date: new Date('2026-12-30T08:00:00'),
    lieu: 'Sidi Bou Said',
    capacite: 40,
    placesReservees: 10,
    gratuit: false
  },
  {
    id: 5,
    titre: 'Atelier Python',
    description: 'Apprentissage des bases de la programmation avec Python.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date('2026-12-31T09:00:00'),
    lieu: 'Salle B2',
    capacite: 25,
    placesReservees: 8,
    gratuit: true
  },
  {
    id: 6,
    titre: 'Conférence Intelligence Artificielle',
    description: 'Présentation des applications de l intelligence artificielle.',
    categorie: 'conference',
    club: 'Club Technologie',
    date: new Date('2027-01-05T11:00:00'),
    lieu: 'Amphithéâtre',
    capacite: 60,
    placesReservees: 25,
    gratuit: true
  },
  {
    id: 7,
    titre: 'Compétition de programmation',
    description: 'Un défi de programmation entre les étudiants de l établissement.',
    categorie: 'competition',
    club: 'Club Informatique',
    date: new Date('2026-12-15T09:00:00'),
    lieu: 'Laboratoire informatique',
    capacite: 30,
    placesReservees: 30,
    gratuit: true
  },
  {
    id: 8,
    titre: 'Sortie à Hammamet',
    description: 'Une journée de découverte et de détente à Hammamet.',
    categorie: 'sortie',
    club: 'Club Culture',
    date: new Date('2027-01-10T08:00:00'),
    lieu: 'Hammamet',
    capacite: 35,
    placesReservees: 12,
    gratuit: false
  }
];
