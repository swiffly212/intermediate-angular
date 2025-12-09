import { DatePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardService } from '../../../core/cardservice';
import { EventsService } from '../../../core/events';

@Component({
  selector: 'app-event-details',
  templateUrl: './event-details.html',
  imports: [DatePipe, RouterLink],
})
export class EventDetails {
  readonly id = input.required<string>();

  eventsService = inject(EventsService);
  cardService = inject(CardService);

  eventResource = this.eventsService?.getEventResource(this.id);

  addTicket(eventId: string) {
    console.log('Adding ticket:', eventId);
    this.cardService.addTicket(eventId);
  }
}
