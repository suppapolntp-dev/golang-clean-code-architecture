import { Component, Input, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService, MonitorData } from '../../core/services/auth.service';

interface SlideMeta {
  id: number;
  title: string;
  subtitle: string;
}

@Component({
  selector: 'app-presentation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="pres-shell">
      <header class="pres-header">
        <div class="pres-progress">
          @for (s of slides; track s.id) {
            <button
              class="step-pill"
              [class.active]="currentSlide() === s.id"
              (click)="goToSlide(s.id)"
            >
              <span class="step-num">{{ s.id }}</span>
              <span class="step-label">{{ s.title }}</span>
            </button>
          }
        </div>
      </header>

      <main class="pres-card">
        <div class="slide-badge">Slide {{ currentSlide() }} / {{ slides.length }} · /presentation/{{ currentSlide() }}</div>
        <h1>{{ activeMeta().title }}</h1>
        <p class="subtitle">{{ activeMeta().subtitle }}</p>

        @switch (currentSlide()) {
          @case (1) {
            <div class="grid-2">
              <div class="panel">
                <h3>Original (Go 1.20)</h3>
                <ul>
                  <li><strong>Web:</strong> GoFiber v2</li>
                  <li><strong>ORM:</strong> GORM + PostgreSQL</li>
                  <li><strong>Auth:</strong> golang-jwt/jwt v5 + bcrypt</li>
                  <li><strong>Config:</strong> koanf v2 + .env</li>
                </ul>
              </div>
              <div class="panel highlight">
                <h3>Ported (Python 3.12 + FastAPI)</h3>
                <ul>
                  <li><strong>Web:</strong> FastAPI (Async) + Pydantic v2</li>
                  <li><strong>ORM:</strong> SQLAlchemy 2.0 Async + asyncpg</li>
                  <li><strong>Auth:</strong> PyJWT + bcrypt (Clean Interfaces)</li>
                  <li><strong>Frontend:</strong> Angular 19 + Signals + Guards</li>
                </ul>
              </div>
            </div>
          }

          @case (2) {
            <div class="layers-stack">
              <div class="layer-box l-domain">
                <strong>1. domain/</strong> — Pure Python Entities (<code>UserEntity</code>, <code>UserTokenEntity</code>) &amp; Repository Interfaces (<code>IUserRepository</code> ABC). Zero framework imports.
              </div>
              <div class="layer-box l-usecase">
                <strong>2. usecases/</strong> — Business Rules (<code>UserUsecase</code>: Register, Login, Refresh, Logout, Profile). Depends only on <code>domain/</code> &amp; security ports.
              </div>
              <div class="layer-box l-interface">
                <strong>3. interface/</strong> — FastAPI Routers (<code>/api/v1/*</code>), Dependency Injection, and <code>PostgresUserRepository</code> adapter.
              </div>
              <div class="layer-box l-infra">
                <strong>4. infrastructure/</strong> — SQLAlchemy ORM Models, Async Engine, <code>BcryptPasswordHasher</code>, <code>JWTTokenProvider</code>, Lifespan.
              </div>
            </div>
          }

          @case (3) {
            <div class="panel">
              <h3>Dependency Rule &amp; Auth Flow</h3>
              <p>Dependencies point strictly inward: <code>infrastructure → interface → usecases → domain</code>.</p>
              <ol>
                <li>Client sends credentials to <code>POST /api/v1/login</code>.</li>
                <li><code>user_router</code> delegates to <code>UserUsecase.login_user()</code> via FastAPI <code>Depends</code>.</li>
                <li><code>UserUsecase</code> verifies password via <code>IPasswordHasher</code> and issues JWT pair via <code>ITokenProvider</code>.</li>
                <li>Tokens are persisted via <code>IUserRepository.upsert_token()</code> for revocation support on <code>/logout</code>.</li>
                <li>Angular <code>authInterceptor</code> attaches <code>Bearer &lt;token&gt;</code>; <code>authGuard</code> protects <code>/profile</code>.</li>
              </ol>
            </div>
          }

          @case (4) {
            <div class="panel">
              <h3>Live Backend Health Check &amp; Demo</h3>
              <p>Test the live FastAPI endpoint <code>GET /api/v1/</code> directly from this presentation:</p>
              <div class="actions-row">
                <button class="btn-primary" (click)="checkHealth()" [disabled]="loading()">
                  {{ loading() ? 'Checking...' : 'Ping FastAPI /api/v1/' }}
                </button>
                <a routerLink="/register" class="btn-secondary">Try Register</a>
                <a routerLink="/login" class="btn-secondary">Try Login</a>
                <a routerLink="/profile" class="btn-secondary">Protected Profile</a>
              </div>
              @if (healthResult()) {
                <pre class="code-out">{{ healthResult() | json }}</pre>
              }
              @if (healthError()) {
                <div class="error-box">{{ healthError() }}</div>
              }
            </div>
          }
        }

        <footer class="pres-footer">
          <button class="btn-secondary" [disabled]="currentSlide() <= 1" (click)="goToSlide(currentSlide() - 1)">
            ← Previous
          </button>
          <button class="btn-primary" [disabled]="currentSlide() >= slides.length" (click)="goToSlide(currentSlide() + 1)">
            Next →
          </button>
        </footer>
      </main>
    </div>
  `,
  styles: [`
    .pres-shell { max-width: 960px; margin: 2rem auto; padding: 0 1.25rem; }
    .pres-progress { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
    .step-pill {
      display: flex; align-items: center; gap: 0.5rem;
      padding: 0.5rem 0.9rem; border-radius: 999px; border: 1px solid #334155;
      background: #0f172a; color: #94a3b8; cursor: pointer; font-size: 0.875rem;
    }
    .step-pill.active { background: #4f46e5; border-color: #6366f1; color: #fff; font-weight: 600; }
    .step-num { background: rgba(255,255,255,0.15); border-radius: 50%; width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.75rem; }
    .pres-card { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 2rem; color: #f8fafc; }
    .slide-badge { display: inline-block; font-size: 0.75rem; color: #818cf8; background: rgba(99,102,241,0.12); padding: 0.25rem 0.75rem; border-radius: 999px; margin-bottom: 0.75rem; }
    h1 { margin: 0 0 0.4rem; font-size: 1.75rem; }
    .subtitle { color: #94a3b8; margin: 0 0 1.5rem; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; }
    .panel { background: #0f172a; border: 1px solid #334155; border-radius: 12px; padding: 1.25rem; }
    .panel.highlight { border-color: #6366f1; }
    .layers-stack { display: flex; flex-direction: column; gap: 0.75rem; }
    .layer-box { padding: 1rem 1.25rem; border-radius: 10px; background: #0f172a; border-left: 4px solid #6366f1; }
    .l-domain { border-color: #10b981; }
    .l-usecase { border-color: #3b82f6; }
    .l-interface { border-color: #f59e0b; }
    .l-infra { border-color: #ec4899; }
    .actions-row { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 1rem 0; }
    .code-out { background: #020617; padding: 1rem; border-radius: 8px; color: #34d399; overflow-x: auto; }
    .error-box { background: rgba(239,68,68,0.15); border: 1px solid #ef4444; color: #fca5a5; padding: 0.75rem; border-radius: 8px; }
    .pres-footer { display: flex; justify-content: space-between; margin-top: 2rem; padding-top: 1.25rem; border-top: 1px solid #334155; }
    .btn-primary, .btn-secondary { padding: 0.6rem 1.2rem; border-radius: 8px; font-weight: 600; cursor: pointer; text-decoration: none; border: none; font-size: 0.9rem; }
    .btn-primary { background: #4f46e5; color: #fff; }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-secondary { background: #334155; color: #f8fafc; }
    .btn-secondary:disabled { opacity: 0.4; cursor: not-allowed; }
  `],
})
export class PresentationComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  readonly slides: SlideMeta[] = [
    { id: 1, title: 'Go → FastAPI Mapping', subtitle: 'Porting golang-clean-code-architecture to Modern Python' },
    { id: 2, title: 'Clean Architecture Layers', subtitle: 'Strict separation of concerns across 4 concentric layers' },
    { id: 3, title: 'Dependency Rule & Auth', subtitle: 'Inward dependency flow, JWT rotation, and Angular Guards' },
    { id: 4, title: 'Live API & Demo', subtitle: 'Interactive verification against the running FastAPI backend' },
  ];

  private slideSignal = signal(1);

  @Input()
  set slide(val: string | undefined) {
    const parsed = Number(val);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= this.slides.length) {
      this.slideSignal.set(parsed);
    } else {
      this.slideSignal.set(1);
    }
  }

  currentSlide = computed(() => this.slideSignal());
  activeMeta = computed(() => this.slides[this.currentSlide() - 1]);

  loading = signal(false);
  healthResult = signal<MonitorData | null>(null);
  healthError = signal<string | null>(null);

  goToSlide(id: number): void {
    this.router.navigate(['/presentation', id]);
  }

  checkHealth(): void {
    this.loading.set(true);
    this.healthError.set(null);
    this.authService.healthCheck().subscribe({
      next: (res) => {
        this.healthResult.set(res.data);
        this.loading.set(false);
      },
      error: () => {
        this.healthError.set('Cannot reach FastAPI at http://localhost:8000/api/v1/ — make sure the backend is running.');
        this.loading.set(false);
      },
    });
  }
}
