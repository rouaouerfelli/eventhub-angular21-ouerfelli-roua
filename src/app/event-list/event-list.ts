import { Component, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { EVENTS } from './events';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = signal(EVENTS);
  favorites = signal<number[]>([]);
  categories = ['Tous', 'Atelier', 'Conférence', 'Sport', 'Rencontre'];
  selectedCategory = signal('Tous');

  onSelectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  getFilteredEvents() {
    if (this.selectedCategory() === 'Tous') {
      return this.events();
    }
    return this.events().filter((event) => event.category === this.selectedCategory());
  }

  onToggleFavorite(id: number) {
    if (this.favorites().includes(id)) {
      this.favorites.update((list) => list.filter((favoriteId) => favoriteId !== id));
    } else {
      this.favorites.update((list) => [...list, id]);
    }
  }
}