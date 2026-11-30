import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ApiErrorResponse } from '../../../../core/models/auth.model';

type RegisterField = 'first_name' | 'last_name' | 'email' | 'password';

interface FastApiValidationItem {
  loc?: Array<string | number>;
  msg?: string;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="form-brand">
          <span class="form-brand__dot" aria-hidden="true"></span>
          <span class="form-brand__name">Khaojai IT</span>
        </div>

        <h1 class="form-title">สร้างบัญชีใหม่</h1>
        <p class="form-subtitle">เริ่มต้นใช้งานระบบด้วยบัญชีของคุณ</p>

        @if (errorMessage()) {
          <div class="error-banner" role="alert">{{ errorMessage() }}</div>
        }

        <form class="auth-form" [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
          <div class="field-row">
            <div class="field">
              <label class="field__label" for="reg-first-name">ชื่อ</label>
              <input
                id="reg-first-name"
                type="text"
                formControlName="first_name"
                class="field__input"
                placeholder="สมชาย"
                (input)="clearServerFieldError('first_name')"
              />
              @if (getFieldError('first_name'); as msg) {
                <span class="field__error">{{ msg }}</span>
              }
            </div>
            <div class="field">
              <label class="field__label" for="reg-last-name">นามสกุล</label>
              <input
                id="reg-last-name"
                type="text"
                formControlName="last_name"
                class="field__input"
                placeholder="ใจดี"
                (input)="clearServerFieldError('last_name')"
              />
              @if (getFieldError('last_name'); as msg) {
                <span class="field__error">{{ msg }}</span>
              }
            </div>
          </div>

          <div class="field">
            <label class="field__label" for="reg-email">อีเมล</label>
            <input
              id="reg-email"
              type="email"
              formControlName="email"
              class="field__input"
              placeholder="name@company.com"
              (input)="clearServerFieldError('email')"
            />
            @if (getFieldError('email'); as msg) {
              <span class="field__error">{{ msg }}</span>
            }
          </div>

          <div class="field">
            <label class="field__label" for="reg-password">รหัสผ่าน</label>
            <input
              id="reg-password"
              type="password"
              formControlName="password"
              class="field__input"
              placeholder="อย่างน้อย 6 ตัวอักษร"
              (input)="clearServerFieldError('password')"
            />
            @if (getFieldError('password'); as msg) {
              <span class="field__error">{{ msg }}</span>
            }
          </div>

          <button type="submit" class="submit-btn" [disabled]="isSubmitting()">
            {{ isSubmitting() ? 'กำลังสร้างบัญชี...' : 'สมัครสมาชิก' }}
          </button>
        </form>

        <p class="footer-prompt">
          มีบัญชีอยู่แล้ว?
          <a routerLink="/login" class="footer-link">เข้าสู่ระบบ</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-6);
      background: var(--surface-page);
    }
    .auth-card {
      width: 100%;
      max-width: 440px;
      padding: var(--space-8);
      background: var(--surface-card);
      border-radius: var(--radius-xl);
      border: 1px solid var(--border-subtle);
      box-shadow: var(--shadow-card);
    }
    .form-brand {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      margin-bottom: var(--space-5);
    }
    .form-brand__dot {
      width: 12px;
      height: 12px;
      border-radius: var(--radius-full);
      background: linear-gradient(135deg, var(--brand-mint) 0%, var(--brand-violet) 100%);
    }
    .form-brand__name {
      font-size: var(--text-sm);
      font-weight: 700;
      color: var(--text-primary);
    }
    .form-title {
      margin: 0 0 var(--space-1);
      font-size: var(--text-2xl);
      font-weight: 700;
      color: var(--text-primary);
    }
    .form-subtitle {
      margin: 0 0 var(--space-6);
      font-size: var(--text-sm);
      color: var(--text-muted);
    }
    .error-banner {
      margin-bottom: var(--space-4);
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-md);
      background: var(--status-danger-bg);
      border: 1px solid var(--status-danger-border);
      color: var(--status-danger-fg);
      font-size: var(--text-sm);
      font-weight: 500;
    }
    .auth-form {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
    .field-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-3);
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .field__label {
      font-size: var(--text-xs);
      font-weight: 600;
      color: var(--text-secondary);
    }
    .field__input {
      width: 100%;
      height: 46px;
      padding: 0 var(--space-4);
      border-radius: var(--radius-md);
      border: 1.5px solid transparent;
      background: var(--surface-input);
      color: var(--text-primary);
      font-size: var(--text-sm);
      outline: none;
    }
    .field__input:focus {
      background: var(--surface-input-focus);
      border-color: var(--border-focus);
    }
    .field__error {
      font-size: var(--text-xs);
      color: var(--status-danger-fg);
    }
    .submit-btn {
      margin-top: var(--space-2);
      width: 100%;
      height: 48px;
      border: none;
      border-radius: var(--radius-full);
      background: var(--action-primary-bg);
      color: var(--action-primary-text);
      font-size: var(--text-sm);
      font-weight: 600;
      cursor: pointer;
    }
    .submit-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .footer-prompt {
      margin: var(--space-6) 0 0;
      text-align: center;
      font-size: var(--text-xs);
      color: var(--text-muted);
    }
    .footer-link {
      color: var(--brand-violet);
      font-weight: 600;
      text-decoration: none;
      margin-left: 4px;
    }
  `],
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly serverFieldErrors = signal<Partial<Record<RegisterField, string>>>({});

  readonly form = this.fb.nonNullable.group({
    first_name: ['', [Validators.required, Validators.maxLength(100)]],
    last_name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(128)]],
  });

  clearServerFieldError(field: RegisterField): void {
    const current = this.serverFieldErrors();
    if (!current[field]) {
      return;
    }
    const next = { ...current };
    delete next[field];
    this.serverFieldErrors.set(next);
  }

  getFieldError(field: RegisterField): string | null {
    const serverErr = this.serverFieldErrors()[field];
    if (serverErr) {
      return serverErr;
    }

    const control = this.form.controls[field];
    if (!control.touched || !control.invalid) {
      return null;
    }

    if (field === 'first_name') {
      return control.hasError('required')
        ? 'กรุณากรอกชื่อ'
        : 'ชื่อต้องไม่เกิน 100 ตัวอักษร';
    }
    if (field === 'last_name') {
      return control.hasError('required')
        ? 'กรุณากรอกนามสกุล'
        : 'นามสกุลต้องไม่เกิน 100 ตัวอักษร';
    }
    if (field === 'email') {
      return control.hasError('required')
        ? 'กรุณากรอกอีเมล'
        : 'รูปแบบอีเมลไม่ถูกต้อง';
    }
    if (control.hasError('required')) {
      return 'กรุณากรอกรหัสผ่าน';
    }
    if (control.hasError('minlength')) {
      return 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร';
    }
    return 'รหัสผ่านต้องไม่เกิน 128 ตัวอักษร';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);
    this.serverFieldErrors.set({});

    const raw = this.form.getRawValue();
    const payload = {
      first_name: raw.first_name.trim(),
      last_name: raw.last_name.trim(),
      email: raw.email.trim(),
      password: raw.password,
    };

    this.authService
      .register(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.isSubmitting.set(false);
          void this.router.navigate(['/login']);
        },
        error: (err: HttpErrorResponse) => {
          this.isSubmitting.set(false);
          this.handleRegisterError(err);
        },
      });
  }

  private handleRegisterError(err: HttpErrorResponse): void {
    if (err.status === 0 || err.status >= 500) {
      this.errorMessage.set('ระบบขัดข้องโปรดลองใหม่');
      return;
    }

    const body = err.error as (ApiErrorResponse & { detail?: FastApiValidationItem[] | string }) | null;

    if (err.status === 409 || body?.error?.code === 'users-001') {
      this.serverFieldErrors.set({ email: 'อีเมลนี้ถูกใช้งานแล้ว' });
      return;
    }

    if (err.status === 422 && Array.isArray(body?.detail)) {
      const nextErrors: Partial<Record<RegisterField, string>> = {};
      for (const item of body.detail) {
        const field = this.extractFieldName(item.loc);
        if (field) {
          nextErrors[field] = this.mapFieldValidationMessage(field, item.msg);
        }
      }
      if (Object.keys(nextErrors).length > 0) {
        this.serverFieldErrors.set(nextErrors);
        return;
      }
    }

    this.errorMessage.set('ระบบขัดข้องโปรดลองใหม่');
  }

  private extractFieldName(loc?: Array<string | number>): RegisterField | null {
    if (!loc) {
      return null;
    }
    const last = loc[loc.length - 1];
    if (
      last === 'first_name' ||
      last === 'last_name' ||
      last === 'email' ||
      last === 'password'
    ) {
      return last;
    }
    return null;
  }

  private mapFieldValidationMessage(field: RegisterField, rawMsg?: string): string {
    if (field === 'first_name') {
      return 'ชื่อไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';
    }
    if (field === 'last_name') {
      return 'นามสกุลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';
    }
    if (field === 'email') {
      if (rawMsg?.includes('special-use') || rawMsg?.includes('reserved')) {
        return 'อีเมลใช้โดเมนสงวน (.test) ไม่ได้ กรุณาใช้อีเมลจริงหรือโดเมนอื่น';
      }
      return 'อีเมลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';
    }
    return 'รหัสผ่านไม่ถูกต้อง (ต้องมี 6-128 ตัวอักษร)';
  }
}
