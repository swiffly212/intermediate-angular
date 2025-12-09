import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Simulation: check if user is "admin"
  // in a real app, want to check UserSignal or Auth Service
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  if (isAdmin) {
    return true;
  } else {
    // redirect to home if not authorized
    alert('Restricted Area!! (Simulating 403)');
    return router.createUrlTree(['/']);
  }
};
