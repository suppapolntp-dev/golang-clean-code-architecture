import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="top-nav">
      <a class="brand" routerLink="/presentation/1">Khaojai Clean Arch</a>
      <div class="nav-links">
        <a routerLink="/presentation/1" routerLinkActive="active">Presentation</a>
        @if (authService.isAuthenticated()) {
          <a routerLink="/profile" routerLinkActive="active">Profile</a>
        } @else {
          <a routerLink="/login" routerLinkActive="active">Login</a>
          <a routerLink="/register" routerLinkActive="active">Register</a>
        }
      </div>
    </nav>
    <router-outlet />
  `,
  styles: [`
    .top-nav {
      display: flex; justify-content: space-between; align-items: center;
      padding: 0.9rem 2rem; background: #0f172a; border-bottom: 1px solid #1e293b;
    }
    .brand { color: #f8fafc; font-weight: 700; font-size: 1.1rem; text-decoration: none; }
    .nav-links { display: flex; gap: 1.25rem; }
    .nav-links a { color: #94a3b8; text-decoration: none; font-size: 0.95rem; font-weight: 500; }
    .nav-links a.active { color: #818cf8; }
  `],
})
export class AppComponent {
  authService = inject(AuthService);
}
