import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { APP_CONFIG } from '../../../../core/config/app.config.token';

interface SlideHighlight {
  tag: string;
  title: string;
  detail: string;
  filePath: string;
  fullDetail: string;
}

interface PresentationSlide {
  page: number;
  topic: string;
  titleDark: string;
  titleViolet: string;
  summary: string;
  highlights: SlideHighlight[];
}

const SLIDES: PresentationSlide[] = [
  {
    page: 1,
    topic: '4-Layer Clean Architecture & Dependency Rule',
    titleDark: 'Clean Architecture.',
    titleViolet: 'Dependency Rule.',
    summary:
      'แยกโค้ดออกเป็น 4 ชั้นชัดเจน โดยชั้นในสุดไม่ผูกกับ FastAPI หรือ SQLAlchemy เลย ทำให้เปลี่ยน Framework หรือ DB ได้โดยไม่กระทบ Business Logic',
    highlights: [
      {
        tag: '01 · domain/',
        title: 'Entities & Repository ABC',
        detail: 'นิยาม UserEntity, Request/Response DTO และ IUserRepository (ABC) โดยไม่มี import ของ FastAPI หรือ DB',
        filePath: 'backend/src/domain/entities/user.py & repositories/user_repository.py',
        fullDetail:
          'ส่วนนี้เปรียบเหมือนพิมพ์เขียวของข้อมูลผู้ใช้และกติกาหลักของบ้าน แยกขาดจากโปรแกรมภายนอกทั้งหมด ต่อให้วันหน้าบริษัทเปลี่ยนฐานข้อมูลหรือเปลี่ยนระบบหลังบ้าน พิมพ์เขียวตรงนี้ก็ยังใช้ต่อได้เหมือนเดิม',
      },
      {
        tag: '02 · usecases/',
        title: 'Application Business Rules',
        detail: 'UserUsecase รวมกฎ register, login, refresh_token, logout และ get_user_profile โดยพึ่งแค่ domain/',
        filePath: 'backend/src/usecases/user_usecase.py',
        fullDetail:
          'เป็นศูนย์รวมขั้นตอนการทำงานหลัก เช่น ห้ามสมัครด้วยอีเมลซ้ำ ต้องตรวจรหัสผ่านให้ตรงก่อนให้เข้าใช้งาน และต้องเก็บบัตรผ่านเข้าสู่ระบบให้เรียบร้อย',
      },
      {
        tag: '03 · interface/',
        title: 'Adapters & Handlers',
        detail: 'user_router.py รับ HTTP Request และ PostgresUserRepository แปลง ORM Model <-> Domain Entity',
        filePath: 'backend/src/interface/handlers/user_router.py & repositories/postgres_user_repository.py',
        fullDetail:
          'ทำหน้าที่เหมือนพนักงานต้อนรับและล่ามแปลภาษา คอยรับคำขอจากหน้าเว็บแล้วส่งต่อให้ฝ่ายทำงานด้านใน พร้อมแปลงข้อมูลให้ตรงรูปแบบก่อนบันทึกลงฐานข้อมูล',
      },
      {
        tag: '04 · infrastructure/',
        title: 'Frameworks & Drivers',
        detail: 'รวม SQLAlchemy Async Engine, BcryptPasswordHasher, JWTTokenProvider และ FastAPI App Setup',
        filePath: 'backend/src/infrastructure/main.py',
        fullDetail:
          'เป็นส่วนของเครื่องมือและระบบหลังบ้านจริงทั้งหมด ทั้งตัวเชื่อมต่อฐานข้อมูล ระบบเข้ารหัสลับเพื่อความปลอดภัย และตัวเปิดให้บริการเว็บหลังบ้าน',
      },
    ],
  },
  {
    page: 2,
    topic: 'Porting GoFiber to FastAPI & SOLID Improvements',
    titleDark: 'GoFiber to FastAPI.',
    titleViolet: 'Cleaner Ports.',
    summary:
      'พอร์ตโครงสร้างจาก GoFiber + GORM สู่ Python FastAPI + Async SQLAlchemy 2.0 พร้อมยกระดับการแยก Interface ใน UseCase ให้คลีนกว่าต้นฉบับ',
    highlights: [
      {
        tag: 'Go -> Python',
        title: '1-to-1 Layer Mapping',
        detail: 'เทียบชั้น config, domain, usecases, interface, infrastructure จากโปรเจกต์ Go ต้นฉบับมาครบทุกส่วน',
        filePath: 'src/ -> backend/src/',
        fullDetail:
          'ถอดแบบการจัดระเบียบโฟลเดอร์จากระบบเดิมที่เป็นภาษา Go มาเป็นภาษา Python แบบครบทุกส่วน เพื่อให้ทีมงานเดิมเปิดอ่านแล้วเข้าใจตำแหน่งของงานแต่ละชิ้นได้ทันที',
      },
      {
        tag: 'SOLID · DIP',
        title: 'IPasswordHasher & ITokenProvider',
        detail: 'สกัด Interface ใน usecases/security.py แทนการเรียก bcrypt และ JWT ตรงๆ ใน UseCase แบบโค้ด Go เดิม',
        filePath: 'backend/src/usecases/security.py',
        fullDetail:
          'ปรับปรุงให้ดีกว่าระบบเดิมตรงที่แยกระบบเข้ารหัสและระบบออกบัตรผ่านออกมาเป็นชิ้นส่วนอิสระ ถ้าอนาคตอยากเปลี่ยนวิธีเข้ารหัสที่ปลอดภัยขึ้นก็ถอดเปลี่ยนได้ทันทีโดยไม่กระทบส่วนอื่น',
      },
      {
        tag: 'Async I/O',
        title: 'FastAPI + asyncpg',
        detail: 'เปลี่ยนจาก sync GORM เป็น AsyncSession + asyncpg รองรับการทำงานแบบ non-blocking เต็มรูปแบบ',
        filePath: 'backend/src/infrastructure/database/connection.py',
        fullDetail:
          'ช่วยให้ระบบรับคำขอจากผู้ใช้หลายคนพร้อมกันได้ลื่นขึ้น ไม่ต้องรอให้คนหนึ่งบันทึกข้อมูลเสร็จก่อนอีกคนถึงจะเริ่มทำงานได้',
      },
      {
        tag: 'Type Safety',
        title: 'Pydantic v2 + Mapped[]',
        detail: 'ตรวจสอบ Input/Output ด้วย Pydantic v2 และใช้ SQLAlchemy 2.0 Mapped types เพื่อความชัดเจน',
        filePath: 'backend/src/infrastructure/database/models.py',
        fullDetail:
          'มีตัวคัดกรองข้อมูลอัตโนมัติตั้งแต่หน้าประตู เช่น ถ้าผู้ใช้กรอกอีเมลผิดรูปแบบหรือตั้งรหัสผ่านสั้นเกินไป ระบบจะแจ้งเตือนกลับทันทีก่อนส่งเข้าฐานข้อมูล',
      },
    ],
  },
  {
    page: 3,
    topic: 'Request Lifecycle & Dependency Injection',
    titleDark: 'Request Lifecycle.',
    titleViolet: 'FastAPI Depends.',
    summary:
      'ไล่เส้นทางของ 1 Request ตั้งแต่รับ HTTP เข้ามาจนถึง Database โดยใช้ FastAPI Depends() ประกอบร่าง Dependency จากชั้นนอกเข้าสู่ชั้นใน',
    highlights: [
      {
        tag: '1 · Router',
        title: 'interface/handlers/user_router.py',
        detail: 'รับ HTTP Payload, ตรวจรูปแบบด้วย Pydantic และส่งต่อให้ UserUsecase ผ่าน Depends(get_user_usecase)',
        filePath: 'backend/src/interface/handlers/user_router.py',
        fullDetail:
          'จุดรับเรื่องจากหน้าเว็บ เช่น เวลามีคนกดปุ่มสมัครสมาชิกหรือเข้าสู่ระบบ คำขอจะวิ่งเข้ามาที่ด่านนี้เป็นจุดแรกเพื่อตรวจความครบถ้วนของข้อมูล',
      },
      {
        tag: '2 · Wiring',
        title: 'interface/handlers/dependencies.py',
        detail: 'ฉีด PostgresUserRepository, BcryptPasswordHasher และ JWTTokenProvider เข้าสู่ UserUsecase',
        filePath: 'backend/src/interface/handlers/dependencies.py',
        fullDetail:
          'เหมือนผู้จัดการที่คอยจัดเตรียมอุปกรณ์ที่จำเป็น ทั้งตัวเชื่อมฐานข้อมูลและตัวตรวจรหัสผ่าน ส่งให้ทีมทำงานหลักหยิบไปใช้ได้ทันที',
      },
      {
        tag: '3 · UseCase',
        title: 'usecases/user_usecase.py',
        detail: 'รัน Business Rules เช่น เช็กอีเมลซ้ำ, Verify รหัสผ่าน และโยน DomainError เมื่อผิดเงื่อนไข',
        filePath: 'backend/src/usecases/user_usecase.py',
        fullDetail:
          'ขั้นตอนตัดสินใจตามกติกาของบริษัท เช่น ถ้ารหัสผ่านไม่ตรงหรือใช้อีเมลซ้ำ ระบบจะหยุดทำงานและส่งเหตุผลที่ชัดเจนกลับไปบอกผู้ใช้',
      },
      {
        tag: '4 · Error Handler',
        title: 'infrastructure/main.py',
        detail: 'ดัก DomainError แปลงเป็น JSON มาตรฐาน { status: "error", error: { code, message } } อัตโนมัติ',
        filePath: 'backend/src/infrastructure/main.py',
        fullDetail:
          'ตัวกลางที่คอยรวบรวมข้อความแจ้งเตือนเมื่อเกิดข้อผิดพลาด แล้วจัดรูปแบบให้อ่านง่ายเป็นมาตรฐานเดียวกันทั้งระบบ เพื่อส่งให้หน้าเว็บแสดงผลได้ถูกต้อง',
      },
    ],
  },
  {
    page: 4,
    topic: 'Database Schema & Stateful JWT Flow',
    titleDark: 'Postgres Schema.',
    titleViolet: 'Stateful JWT.',
    summary:
      'ออกแบบฐานข้อมูล PostgreSQL 3 ตาราง และเก็บ Token ลงฐานข้อมูลเพื่อรองรับการทำ Token Rotation และการเพิกถอนสิทธิ์เมื่อ Logout',
    highlights: [
      {
        tag: 'Table · users',
        title: 'Core Account Store',
        detail: 'เก็บ id, email (unique index), password (bcrypt hash), first_name, last_name และ timestamps',
        filePath: 'backend/src/infrastructure/database/models.py',
        fullDetail:
          'ตารางเก็บข้อมูลส่วนตัวของสมาชิกแต่ละคน โดยรหัสผ่านจะถูกแปลงเป็นรหัสลับก่อนบันทึกเสมอ ไม่มีใครสามารถเปิดดูรหัสผ่านจริงของผู้ใช้ได้',
      },
      {
        tag: 'Table · user_permissions',
        title: 'Role & Access Mapping',
        detail: 'ผูก FK user_id แบบ CASCADE และกำหนดสิทธิ์เริ่มต้น "user" ให้บัญชีใหม่ทันทีตอนสมัคร',
        filePath: 'backend/src/interface/repositories/postgres_user_repository.py',
        fullDetail:
          'ตารางกำหนดบทบาทและสิทธิ์การใช้งาน ทุกคนที่สมัครใหม่จะได้สิทธิ์ผู้ใช้งานทั่วไปอัตโนมัติ และพร้อมต่อยอดแยกสิทธิ์ผู้ดูแลระบบในอนาคตได้ทันที',
      },
      {
        tag: 'Table · user_tokens',
        title: 'Token Rotation & Revoke',
        detail: 'เก็บ access และ refresh token เพื่อตรวจสอบตอนเรียก /refresh-token และลบทิ้งเมื่อ /logout',
        filePath: 'backend/src/usecases/user_usecase.py',
        fullDetail:
          'ตารางเก็บบัตรผ่านเข้าใช้งานระบบ ทำให้สามารถสั่งยกเลิกสิทธิ์ได้ทันทีเมื่อผู้ใช้กดออกจากระบบ ป้องกันการนำบัตรผ่านเก่ากลับมาใช้ซ้ำ',
      },
      {
        tag: 'Auth Guard',
        title: 'get_current_user_id',
        detail: 'ตรวจสอบ Bearer JWT, เช็ก type="access" และยืนยันว่า Token ยังอยู่ใน DB ก่อนอนุญาตเข้า /profile',
        filePath: 'backend/src/interface/handlers/dependencies.py',
        fullDetail:
          'พนักงานรักษาความปลอดภัยที่ตรวจบัตรผ่านทุกครั้งก่อนอนุญาตให้เปิดดูข้อมูลส่วนตัว เพื่อให้แน่ใจว่าเป็นเจ้าของบัญชีตัวจริงและยังไม่ได้ออกจากระบบ',
      },
    ],
  },
  {
    page: 5,
    topic: 'Unit Testing Proof & Full-Stack Deployment',
    titleDark: 'Testable Core.',
    titleViolet: 'Docker Ready.',
    summary:
      'พิสูจน์ผลลัพธ์ของ Clean Architecture ด้วย Unit Test ที่รันได้ทันทีโดยไม่ต้องต่อ PostgreSQL พร้อม Container สำหรับรันครบทั้งระบบ',
    highlights: [
      {
        tag: 'pytest',
        title: 'tests/test_user_usecase.py',
        detail: 'ใช้ InMemoryUserRepository, FakeHasher และ FakeTokenProvider เทสต์กฎธุรกิจได้ในเสี้ยววินาที',
        filePath: 'backend/tests/test_user_usecase.py',
        fullDetail:
          'ชุดตรวจคุณภาพระบบอัตโนมัติที่จำลองการสมัคร เข้าสู่ระบบ และออกจากระบบได้ครบทุกขั้นตอนภายในไม่กี่วินาที ช่วยให้มั่นใจว่าแก้โค้ดแล้วฟีเจอร์เดิมไม่พัง',
      },
      {
        tag: 'Frontend',
        title: 'Angular 19 Standalone',
        detail: 'ใช้ Signals-first AuthService, Functional Guards/Interceptor และธีม Split-Card ของ Khaojai IT',
        filePath: 'frontend/src/app/core/services/auth.service.ts',
        fullDetail:
          'หน้าเว็บที่ผู้ใช้มองเห็นจริง ออกแบบให้สะอาดตา ใช้งานง่าย แจ้งเตือนชัดเจนทั้งกรณีกรอกข้อมูลไม่ครบหรือระบบขัดข้อง พร้อมจัดหน้าจอให้เข้ากับภาพลักษณ์ของ Khaojai IT',
      },
      {
        tag: 'Docker Compose',
        title: 'db + backend + frontend',
        detail: 'รัน PostgreSQL 16 (healthcheck), FastAPI (port 8000) และ Angular Nginx (port 4200) ด้วยคำสั่งเดียว',
        filePath: 'docker-compose.yml',
        fullDetail:
          'มัดรวมทั้งฐานข้อมูล ระบบหลังบ้าน และหน้าเว็บไว้เป็นชุดเดียวกัน คนตรวจสามารถพิมพ์คำสั่งเดียวเพื่อเปิดระบบทั้งหมดขึ้นมาทดลองใช้งานได้ทันทีโดยไม่ต้องตั้งค่าเองทีละอย่าง',
      },
      {
        tag: 'Nginx Proxy',
        title: 'Reverse Proxy & SPA Fallback',
        detail: 'ส่ง /api/* ไปหา backend:8000 และ fallback SPA route เพื่อให้รีเฟรชหน้า /presentation/* ได้ไม่ติด 404',
        filePath: 'frontend/nginx.conf',
        fullDetail:
          'ตัวกลางที่คอยส่งต่อคำขอจากหน้าเว็บไปหาระบบหลังบ้านอย่างราบรื่น และช่วยให้ผู้ใช้กดรีเฟรชหรือเปลี่ยนหน้าไปมาได้โดยไม่เจอหน้าจอเออเรอร์',
      },
    ],
  },
];

@Component({
  selector: 'app-presentation',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './presentation.component.html',
  styleUrl: './presentation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PresentationComponent implements OnInit {
  readonly authService = inject(AuthService);
  private readonly appConfig = inject(APP_CONFIG);
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  readonly page = input<string>('1');
  readonly slides = SLIDES;
  readonly activeTooltipTag = signal<string | null>(null);

  // Live Telemetry HUD
  readonly health = signal<{
    status: string;
    database: string;
    db_latency_ms: number | null;
  } | null>(null);
  readonly jwtRemaining = signal<string>('—');

  // Live Flow Simulator
  readonly selectedEndpoint = signal<'/api/v1/profile' | '/api/v1/'>('/api/v1/profile');
  readonly isTracing = signal<boolean>(false);
  readonly activeTraceTag = signal<string | null>(null);
  readonly traceResult = signal<{
    ok: boolean;
    status: number;
    endpoint: string;
    serverMs: string | null;
    totalMs: number;
    payload: string;
  } | null>(null);

  private readonly layerTraceOrder = [
    '03 · interface/',
    '02 · usecases/',
    '01 · domain/',
    '04 · infrastructure/',
  ];

  ngOnInit(): void {
    this.checkHealth();
    this.updateJwtCountdown();
    const timer = setInterval(() => this.updateJwtCountdown(), 1000);
    this.destroyRef.onDestroy(() => clearInterval(timer));
  }

  checkHealth(): void {
    this.http
      .get<{ data: { status: string; database: string; db_latency_ms: number | null } }>(
        `${this.appConfig.apiBaseUrl}/api/v1/`,
      )
      .subscribe({
        next: (res) => this.health.set(res.data),
        error: () =>
          this.health.set({ status: 'offline', database: 'disconnected', db_latency_ms: null }),
      });
  }

  selectEndpoint(endpoint: '/api/v1/profile' | '/api/v1/'): void {
    this.selectedEndpoint.set(endpoint);
  }

  runLiveTrace(): void {
    if (this.isTracing()) return;
    const endpoint = this.selectedEndpoint();
    this.isTracing.set(true);
    this.traceResult.set(null);

    const start = performance.now();
    this.animateLayerSequence();

    this.http
      .get<unknown>(`${this.appConfig.apiBaseUrl}${endpoint}`, { observe: 'response' })
      .subscribe({
        next: (res: HttpResponse<unknown>) => {
          const totalMs = Math.round((performance.now() - start) * 10) / 10;
          const serverMs = res.headers.get('X-Response-Time-Ms');
          this.traceResult.set({
            ok: true,
            status: res.status,
            endpoint,
            serverMs,
            totalMs,
            payload: JSON.stringify(res.body, null, 2),
          });
          this.isTracing.set(false);
        },
        error: (err) => {
          const totalMs = Math.round((performance.now() - start) * 10) / 10;
          this.traceResult.set({
            ok: false,
            status: err.status ?? 0,
            endpoint,
            serverMs: null,
            totalMs,
            payload: JSON.stringify(err.error ?? { message: 'Request failed' }, null, 2),
          });
          this.isTracing.set(false);
        },
      });
  }

  private animateLayerSequence(): void {
    this.layerTraceOrder.forEach((tag, idx) => {
      setTimeout(() => this.activeTraceTag.set(tag), idx * 140);
    });
    setTimeout(() => this.activeTraceTag.set(null), this.layerTraceOrder.length * 140 + 450);
  }

  private updateJwtCountdown(): void {
    const token = localStorage.getItem('khaojai_access_token');
    if (!token) {
      this.jwtRemaining.set('No token');
      return;
    }
    try {
      const payload = JSON.parse(atob(token.split('.')[1])) as { exp?: number };
      if (!payload.exp) {
        this.jwtRemaining.set('Active');
        return;
      }
      const diffSec = Math.floor(payload.exp - Date.now() / 1000);
      if (diffSec <= 0) {
        this.jwtRemaining.set('Expired');
        return;
      }
      const mins = Math.floor(diffSec / 60);
      const secs = diffSec % 60;
      this.jwtRemaining.set(`${mins}m ${secs.toString().padStart(2, '0')}s`);
    } catch {
      this.jwtRemaining.set('Active');
    }
  }

  readonly currentPageNumber = computed(() => {
    const parsed = Number(this.page());
    if (!Number.isFinite(parsed) || parsed < 1) {
      return 1;
    }
    if (parsed > SLIDES.length) {
      return SLIDES.length;
    }
    return Math.floor(parsed);
  });

  readonly currentSlide = computed(() => {
    const index = this.currentPageNumber() - 1;
    return SLIDES[index] ?? SLIDES[0];
  });

  readonly hasPrev = computed(() => this.currentPageNumber() > 1);
  readonly hasNext = computed(() => this.currentPageNumber() < SLIDES.length);

  toggleTooltip(tag: string): void {
    this.activeTooltipTag.update((current) => (current === tag ? null : tag));
  }

  closeTooltip(): void {
    this.activeTooltipTag.set(null);
  }

  goToPage(pageNumber: number): void {
    this.activeTooltipTag.set(null);
    void this.router.navigate(['/presentation', pageNumber]);
  }

  logout(): void {
    this.authService.logout();
  }
}
