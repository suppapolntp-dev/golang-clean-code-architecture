import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { PresentationComponent } from './features/presentation/presentation.component';
import { LoginComponent } from './features/auth/login.component';
import { RegisterComponent } from './features/auth/register.component';
import { ProfileComponent } from './features/profile/profile.component';

export const routes: Routes = [
  { path: '', redirectTo: 'presentation/1', pathMatch: 'full' },
  { path: 'presentation', redirectTo: 'presentation/1', pathMatch: 'full' },
  { path: 'presentation/:slide', component: PresentationComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'presentation/1' },
];
