import { Component, inject, signal } from '@angular/core';
import { EventsService } from '../../../core/events';
import { EventCard } from '../event-card/event-card';
import { SearchBar } from '../search-bar/search-bar';

@Component({
  selector: 'app-event-list',
  imports: [EventCard, SearchBar],
  templateUrl: './event-list.html',
})
export class EventList {
  readonly eventsService = inject(EventsService);
  searchQuery = signal<string>('');

  readonly events = this.eventsService.getEventsResource(this.searchQuery);

  deleteEvent(eventId: string) {
    this.eventsService.deleteEvent(eventId).subscribe({
      next: () => {
        this.events.reload();
      },
      error: (msg) => {
        console.error('Delete failed: ', msg);
        alert('Could not remove the event');
      },
    });
  }
}
