import { signal } from '@angular/core';
export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-01-15',
    place: 'Campus',
    price: 0,
    imageUrl: 'assets/typescript.jpg',
    description: 'Découverte de TypeScript : types, interfaces et classes.',
  },
  {
    id: 2,
    title: 'Atelier Angular',
    category: 'Atelier',
    date: '2027-01-22',
    place: 'Salle B12',
    price: 15,
    imageUrl: 'assets/angular.jpg',
    description: 'Créer une première application Angular avec les signals.',
  },
  {
    id: 3,
    title: 'Conférence Intelligence artificielle',
    category: 'Conférence',
    date: '2027-02-05',
    place: 'Amphithéâtre A',
    price: 0,
    imageUrl: 'assets/ia.jpg',
    description: "Les usages de l'intelligence artificielle dans les métiers du web.",
  },
  {
    id: 4,
    title: 'Conférence Cybersécurité',
    category: 'Conférence',
    date: '2027-02-12',
    place: 'Amphithéâtre B',
    price: 10,
    imageUrl: 'assets/cybersecurite.jpg',
    description: 'Les bons réflexes pour protéger ses données et ses comptes.',
  },
  {
    id: 5,
    title: 'Tournoi de football',
    category: 'Sport',
    date: '2027-03-06',
    place: 'Stade universitaire',
    price: 5,
    imageUrl: 'assets/football.jpg',
    description: 'Tournoi entre étudiants, par équipes de cinq joueurs.',
  },
  {
    id: 6,
    title: 'Course du campus',
    category: 'Sport',
    date: '2027-03-20',
    place: 'Campus',
    price: 0,
    imageUrl: 'assets/course.jpg',
    description: 'Une course de 5 km ouverte à tous les niveaux.',
  },
];
export const FAVORITES = signal<number[]>([]);