import { DatePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventsService } from '../../../core/events';

@Component({
  selector: 'app-event-details',
  templateUrl: './event-details.html',
  imports: [DatePipe, RouterLink],
})
export class EventDetails {
  readonly id = input.required<string>();

  eventsService = inject(EventsService);

  eventResource = this.eventsService?.getEventResource(this.id);
}
