import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { TICKETS_URL } from './tokens';

export interface TicketEntry {
  id: string;
  eventId: string;
}

@Injectable({
  providedIn: 'root',
})
export class CardService {
  http = inject(HttpClient);
  ticketUrl = inject(TICKETS_URL);

  ticketIds = signal<string[]>([]);

  ticketCount = computed(() => this.ticketIds()?.length);

  constructor() {
    this.loadTickets();
  }

  private loadTickets() {
    this.http.get<TicketEntry[]>(this.ticketUrl).subscribe({
      next: (data) => {
        // Extract just the event IDs for our local state
        const ids = data.map((t) => t.eventId);
        this.ticketIds.set(ids);
      },
      error: (err) => console.error('Failed to load cart', err),
    });
  }

  addTicket(eventId: string) {
    const previousTickets = this.ticketIds();

    this.ticketIds.update((current) => [...current, eventId]);

    this.http.post(this.ticketUrl, { eventId }).subscribe({
      next: (data) => {
        console.log('Optimistic update was successful');
      },
      error: (msg) => {
        console.error('Failed to add ticket to cart', msg);
        // then restore previous state
        this.ticketIds.set(previousTickets);
      },
    });
  }
}
