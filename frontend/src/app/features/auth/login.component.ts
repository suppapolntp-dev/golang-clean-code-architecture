import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-card">
      <h2>Sign In</h2>
      <p class="muted">Authenticate against FastAPI <code>POST /api/v1/login</code></p>

      @if (error()) {
        <div class="alert-error">{{ error() }}</div>
      }

      <form (ngSubmit)="onSubmit()">
        <label>Email
          <input type="email" [(ngModel)]="email" name="email" required placeholder="guy@khaojai.ai" />
        </label>
        <label>Password
          <input type="password" [(ngModel)]="password" name="password" required placeholder="••••••••" />
        </label>
        <button type="submit" [disabled]="loading()">
          {{ loading() ? 'Signing in...' : 'Login' }}
        </button>
      </form>

      <p class="switch-link">Don't have an account? <a routerLink="/register">Register</a></p>
    </div>
  `,
  styles: [`
    .auth-card { max-width: 420px; margin: 3rem auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 2rem; color: #f8fafc; }
    .muted { color: #94a3b8; font-size: 0.9rem; margin-bottom: 1.5rem; }
    form { display: flex; flex-direction: column; gap: 1rem; }
    label { display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.875rem; color: #cbd5e1; }
    input { padding: 0.65rem 0.85rem; border-radius: 8px; border: 1px solid #334155; background: #0f172a; color: #fff; }
    button { margin-top: 0.5rem; padding: 0.75rem; border-radius: 8px; border: none; background: #4f46e5; color: #fff; font-weight: 600; cursor: pointer; }
    button:disabled { opacity: 0.5; }
    .alert-error { background: rgba(239,68,68,0.15); border: 1px solid #ef4444; color: #fca5a5; padding: 0.75rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.875rem; }
    .switch-link { margin-top: 1.25rem; text-align: center; font-size: 0.875rem; color: #94a3b8; }
    a { color: #818cf8; }
  `],
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  loading = signal(false);
  error = signal<string | null>(null);

  onSubmit(): void {
    this.loading.set(true);
    this.error.set(null);
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.error?.message || 'Login failed. Check your credentials.');
      },
    });
  }
}
