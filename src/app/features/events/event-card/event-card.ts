import { DatePipe } from '@angular/common';
import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-card',
  templateUrl: './event-card.html',
  imports: [RouterLink, DatePipe],
})
export class EventCard {
  id = input.required<string>();
  title = input.required<string>();
  image = input.required<string>();
  date = input<string>();
  initialLike = input(false);

  removeEvent = output<void>();

  isFavorite = linkedSignal(() => this.initialLike());

  daysUntil = computed(() => {
    const eventDate = this.date();
    if (!eventDate) {
      return null;
    }
    const today = new Date();
    const targetDate = new Date(eventDate);

    const diffTime = targetDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (24 * 60 * 60 * 1000));
  });

  toggleFavorite() {
    this.isFavorite?.update((value) => !value);
  }
}
