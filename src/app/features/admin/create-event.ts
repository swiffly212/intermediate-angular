import { Component, inject, signal } from '@angular/core';
import { debounce, disabled, Field, form, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { EventsService } from '../../core/events';
import { DevFestEvent } from '../../models/event.model';
export interface CreateEventForm extends Omit<DevFestEvent, 'id'> {}

@Component({
  selector: 'app-create-event',
  templateUrl: './create-event.html',
  imports: [Field],
})
export class CreateEvent {
  eventData = signal<CreateEventForm>({
    title: '',
    description: '',
    date: new Date().toISOString().slice(0, 16),
    location: '',
    speakers: [],
    image: '/images/event4.png',
  });

  eventService = inject(EventsService);
  router = inject(Router);

  form = form(this.eventData, (root) => {
    // can use special functions
    required(root.title, { message: 'Title is required' });
    // debounces the update of the form field value itself
    // useful when user is looking for location with specific scity and
    // api under the hood is pulling the city, user enters something, wait 300ms, then hit the api
    debounce(root.description, 1000);

    /* can do dependencies across fields
    example: disable description field until there is a title
    */
    disabled(root.description, ({ valueOf }) => !valueOf(root.title));

    required(root.description, { message: 'Description is required' });
    minLength(root.description, 10, { message: 'Description must be at least 10 characters' });

    required(root.date, { message: 'Date is required' });
    required(root.location, { message: 'Location is required' });
  });

  addSpeaker() {
    this.eventData.update((current) => ({ ...current, speakers: [...current.speakers, ''] }));
  }

  removeSpeaker(index: number) {
    this.eventData.update((current) => ({
      ...current,
      speakers: current.speakers.filter((_, i) => i !== index),
    }));
  }

  onSubmit(event: SubmitEvent) {
    // prevent default form submissoin
    event.preventDefault();

    if (this.form()?.invalid()) {
      return;
    }

    const payload = this.eventData();
    console.log('PAYLOAD', payload);

    this.eventService.createEvent(payload).subscribe({
      next: () => {
        alert('Event created!');
        this.router.navigate(['/']);
      },
      error: (msg) => {
        console.error('Unable to create new event', msg);
      },
    });
  }
}
