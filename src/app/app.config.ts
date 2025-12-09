import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';
import { API_URL } from './core/tokens';

export const appConfig: ApplicationConfig = {
  providers: [
    // Day 1: Zone.js enabled. Day 2: switch to provideZonelessChangeDetection()
    provideZoneChangeDetection({ eventCoalescing: true }),

    /* withComponentInputBinding allows us to introudce regular names in the component, and if it matches the route, it will bind */
    provideRouter(routes, withComponentInputBinding(), withViewTransitions()),

    provideHttpClient(withFetch()),

    // we only provide the BASE url
    //The TICKETS_URL is 'providedIn: root' via its factory
    { provide: API_URL, useValue: 'http://localhost:3000' },
  ],
};
