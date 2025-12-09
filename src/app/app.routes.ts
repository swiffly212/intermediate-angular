import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';
import { EventDetails } from './features/events/event-details/event-details';
import { EventList } from './features/events/event-list/event-list';

export const routes: Routes = [
  { path: '', component: EventList },
  { path: 'event/:id', component: EventDetails },
  {
    path: 'admin/create',
    loadComponent: () => import('./features/admin/create-event').then((n) => n.CreateEvent),
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: '' },
];
