import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/auth/pages/login/login.component').then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/auth/pages/register/register.component').then(
        (m) => m.RegisterComponent,
      ),
  },
  {
    path: 'presentation',
    pathMatch: 'full',
    redirectTo: 'presentation/1',
  },
  {
    path: 'presentation/:page',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/presentation/pages/presentation/presentation.component').then(
        (m) => m.PresentationComponent,
      ),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
