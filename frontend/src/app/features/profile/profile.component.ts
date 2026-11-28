import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, UserEntity } from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-card">
      <div class="header-row">
        <h2>Protected Profile</h2>
        <button class="btn-logout" (click)="authService.logout()">Logout</button>
      </div>
      <p class="muted">Fetched via <code>GET /api/v1/profile</code> with <code>authInterceptor</code> &amp; <code>authGuard</code>.</p>

      @if (user()) {
        <div class="info-grid">
          <div><span class="label">ID</span><strong>{{ user()!.id }}</strong></div>
          <div><span class="label">Email</span><strong>{{ user()!.email }}</strong></div>
          <div><span class="label">First Name</span><strong>{{ user()!.first_name }}</strong></div>
          <div><span class="label">Last Name</span><strong>{{ user()!.last_name }}</strong></div>
        </div>
      } @else {
        <p>Loading profile...</p>
      }
    </div>
  `,
  styles: [`
    .profile-card { max-width: 560px; margin: 3rem auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 2rem; color: #f8fafc; }
    .header-row { display: flex; justify-content: space-between; align-items: center; }
    .muted { color: #94a3b8; font-size: 0.9rem; margin-bottom: 1.5rem; }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; background: #0f172a; padding: 1.25rem; border-radius: 12px; }
    .label { display: block; font-size: 0.75rem; color: #94a3b8; margin-bottom: 0.25rem; }
    .btn-logout { background: #ef4444; color: #fff; border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-weight: 600; }
  `],
})
export class ProfileComponent implements OnInit {
  authService = inject(AuthService);
  user = signal<UserEntity | null>(this.authService.currentUser());

  ngOnInit(): void {
    this.authService.getProfile().subscribe({
      next: (res) => this.user.set(res.data),
    });
  }
}
