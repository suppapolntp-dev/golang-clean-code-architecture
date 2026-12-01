import { InjectionToken } from '@angular/core';

export interface AppConfig {
  apiBaseUrl: string;
}

const GITHUB_PAGES_HOST = 'suppapolntp-dev.github.io';
const REMOTE_BACKEND_URL = 'https://qld-ping-bold-decorating.trycloudflare.com';

export function resolveDefaultApiBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location.hostname === GITHUB_PAGES_HOST) {
    return REMOTE_BACKEND_URL;
  }
  return '';
}

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG', {
  providedIn: 'root',
  factory: () => ({
    apiBaseUrl: resolveDefaultApiBaseUrl(),
  }),
});
