import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

export interface UserEntity {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  created_at?: string;
}

export interface TokenEntity {
  access_token: string;
  refresh_token: string;
}

export interface ApiResponse<T> {
  status: string;
  data: T;
}

export interface LoginData {
  user: UserEntity;
  token: TokenEntity;
}

export interface MonitorData {
  name: string;
  version: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = 'http://localhost:8000/api/v1';
  private readonly ACCESS_KEY = 'khaojai_access_token';
  private readonly REFRESH_KEY = 'khaojai_refresh_token';
  private readonly USER_KEY = 'khaojai_user';

  currentUser = signal<UserEntity | null>(this.loadStoredUser());
  isAuthenticated = computed(() => !!this.getAccessToken());

  constructor(private http: HttpClient, private router: Router) {}

  private loadStoredUser(): UserEntity | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.ACCESS_KEY);
  }

  healthCheck(): Observable<ApiResponse<MonitorData>> {
    return this.http.get<ApiResponse<MonitorData>>(`${this.apiUrl}/`);
  }

  register(payload: {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
  }): Observable<ApiResponse<UserEntity>> {
    return this.http.post<ApiResponse<UserEntity>>(`${this.apiUrl}/register`, payload);
  }

  login(payload: { email: string; password: string }): Observable<ApiResponse<LoginData>> {
    return this.http.post<ApiResponse<LoginData>>(`${this.apiUrl}/login`, payload).pipe(
      tap((res) => {
        if (res.data?.token) {
          localStorage.setItem(this.ACCESS_KEY, res.data.token.access_token);
          localStorage.setItem(this.REFRESH_KEY, res.data.token.refresh_token);
          localStorage.setItem(this.USER_KEY, JSON.stringify(res.data.user));
          this.currentUser.set(res.data.user);
        }
      })
    );
  }

  getProfile(): Observable<ApiResponse<UserEntity>> {
    return this.http.get<ApiResponse<UserEntity>>(`${this.apiUrl}/profile`).pipe(
      tap((res) => {
        if (res.data) {
          localStorage.setItem(this.USER_KEY, JSON.stringify(res.data));
          this.currentUser.set(res.data);
        }
      })
    );
  }

  logout(): void {
    this.http.post(`${this.apiUrl}/logout`, {}).subscribe({
      complete: () => this.clearSession(),
      error: () => this.clearSession(),
    });
  }

  private clearSession(): void {
    localStorage.removeItem(this.ACCESS_KEY);
    localStorage.removeItem(this.REFRESH_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }
}
