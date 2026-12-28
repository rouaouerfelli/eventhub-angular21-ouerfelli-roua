import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EventItem } from '../event-list/events';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  event = input.required<EventItem>();
  isFavorite = input(false);
  toggleFavorite = output<number>();

  onToggleFavorite() {
    this.toggleFavorite.emit(this.event().id);
  }
}