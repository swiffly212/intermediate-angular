import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateEventForm } from '../features/admin/create-event';
import { DevFestEvent } from '../models/event.model';
import { API_URL } from './tokens';

@Injectable({
  providedIn: 'root',
})
export class EventsService {
  private url = inject(API_URL);
  private api = `${this.url}/events`;
  http = inject(HttpClient);

  // HTTP Resource will abort any request that was in flight if the signal it is subscribed to is changed; at this point, we cannot control that

  getEventsResource(query: Signal<string>) {
    return httpResource<DevFestEvent[]>(() => {
      const q = query();
      return q ? `${this.api}?q=${q}` : this.api;
    });
  }

  getEventResource(id: Signal<string>) {
    return httpResource<DevFestEvent>(() => {
      const eventId = id();
      return `${this.api}/${eventId}`;
    });
  }

  deleteEvent(eventId: string): Observable<void> {
    return this.http.delete<void>(`${this.api}/${eventId}`);
  }

  createEvent(eventData: CreateEventForm) {
    return this.http.post(`${this.api}`, eventData);
  }
}
