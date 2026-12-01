import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { APP_CONFIG } from '../config/app.config.token';
import {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  UserEntity,
} from '../models/auth.model';

const ACCESS_TOKEN_KEY = 'khaojai_access_token';
const REFRESH_TOKEN_KEY = 'khaojai_refresh_token';
const USER_KEY = 'khaojai_user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly appConfig = inject(APP_CONFIG);
  private readonly apiBase = `${this.appConfig.apiBaseUrl}/api/v1`;

  private readonly accessTokenSignal = signal<string | null>(
    this.readStorage(ACCESS_TOKEN_KEY),
  );
  private readonly currentUserSignal = signal<UserEntity | null>(
    this.readStoredUser(),
  );

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => Boolean(this.accessTokenSignal()));

  login(payload: LoginRequest): Observable<ApiResponse<LoginResponse>> {
    return this.http
      .post<ApiResponse<LoginResponse>>(`${this.apiBase}/login`, payload)
      .pipe(
        tap((response) => {
          if (response.data) {
            this.persistSession(response.data);
          }
        }),
      );
  }

  register(payload: RegisterRequest): Observable<ApiResponse<UserEntity>> {
    return this.http.post<ApiResponse<UserEntity>>(
      `${this.apiBase}/register`,
      payload,
    );
  }

  getProfile(): Observable<ApiResponse<UserEntity>> {
    return this.http.get<ApiResponse<UserEntity>>(`${this.apiBase}/profile`).pipe(
      tap((response) => {
        if (response.data) {
          this.currentUserSignal.set(response.data);
          localStorage.setItem(USER_KEY, JSON.stringify(response.data));
        }
      }),
    );
  }

  logout(): void {
    const token = this.accessTokenSignal();
    if (token) {
      this.http.post(`${this.apiBase}/logout`, {}).subscribe({
        error: () => {
          // Clear client session even if token is already expired.
        },
      });
    }
    this.clearSession();
    void this.router.navigate(['/login']);
  }

  getAccessToken(): string | null {
    return this.accessTokenSignal();
  }

  private persistSession(data: LoginResponse): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, data.token.access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, data.token.refresh_token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    this.accessTokenSignal.set(data.token.access_token);
    this.currentUserSignal.set(data.user);
  }

  private clearSession(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.accessTokenSignal.set(null);
    this.currentUserSignal.set(null);
  }

  private readStorage(key: string): string | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    return localStorage.getItem(key);
  }

  private readStoredUser(): UserEntity | null {
    const raw = this.readStorage(USER_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as UserEntity;
    } catch {
      return null;
    }
  }
}
