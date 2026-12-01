import { InjectionToken } from '@angular/core';

export interface AppConfig {
  apiBaseUrl: string;
}

const GITHUB_PAGES_HOST = 'suppapolntp-dev.github.io';
const RENDER_BACKEND_URL = 'https://khaojai-clean-arch-api.onrender.com';

export function resolveDefaultApiBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location.hostname === GITHUB_PAGES_HOST) {
    return RENDER_BACKEND_URL;
  }
  return '';
}

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG', {
  providedIn: 'root',
  factory: () => ({
    apiBaseUrl: resolveDefaultApiBaseUrl(),
  }),
});
