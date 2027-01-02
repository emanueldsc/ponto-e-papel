import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {HeroSlide, SeasonalTheme, buildWhatsappUrl} from '../data/catalog';
import {ThemeOverlay} from './theme-overlay';
import {SITE_CONFIG} from '../data/site-config';

@Component({
  selector: 'app-hero-carousel',
  imports: [MatIconModule, ThemeOverlay],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(touchstart)': 'onTouchStart($event)',
    '(touchend)': 'onTouchEnd($event)',
  },
  template: `
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques do estúdio"
      class="relative w-full overflow-hidden min-h-[290px] md:min-h-[400px] lg:min-h-[460px] flex items-end bg-espresso"
    >
      <div class="absolute inset-0">
        @for (slide of slides(); track $index) {
          @if (!failedSlides().has($index)) {
            <img
              [src]="slide.src"
              [alt]="slide.alt"
              referrerpolicy="no-referrer"
              (error)="markSlideFailed($index)"
              class="absolute inset-0 w-full h-full object-cover motion-safe:transition-opacity motion-safe:duration-500"
              [class.opacity-100]="currentSlide() === $index"
              [class.opacity-0]="currentSlide() !== $index"
            />
          } @else {
            <div
              class="absolute inset-0 bg-gradient-to-br from-espresso via-espresso-muted to-sage motion-safe:transition-opacity motion-safe:duration-500"
              [class.opacity-100]="currentSlide() === $index"
              [class.opacity-0]="currentSlide() !== $index"
              aria-hidden="true"
            ></div>
          }
        }
      </div>

      <div
        class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20"
        aria-hidden="true"
      ></div>

      @if (effects() && activeTheme().key !== 'normal') {
        <app-theme-overlay [theme]="activeTheme().key" />
      }

      <button
        type="button"
        (click)="prevSlide()"
        aria-label="Foto anterior"
        class="absolute left-3 md:left-5 top-4 md:top-1/2 md:-translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-black/45 md:bg-black/50 text-white flex items-center justify-center hover:bg-black/75 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <mat-icon
          aria-hidden="true"
          class="!text-[20px] md:!text-[22px] !w-[20px] !h-[20px] md:!w-[22px] md:!h-[22px] leading-none"
          >chevron_left</mat-icon
        >
      </button>

      <button
        type="button"
        (click)="nextSlide()"
        aria-label="Próxima foto"
        class="absolute right-3 md:right-5 top-4 md:top-1/2 md:-translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-black/45 md:bg-black/50 text-white flex items-center justify-center hover:bg-black/75 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <mat-icon
          aria-hidden="true"
          class="!text-[20px] md:!text-[22px] !w-[20px] !h-[20px] md:!w-[22px] md:!h-[22px] leading-none"
          >chevron_right</mat-icon
        >
      </button>

      <div
        class="relative z-10 max-w-6xl mx-auto w-full px-4 pt-20 pb-6 md:px-20 md:pt-28 md:pb-9 xl:px-8 lg:pb-12 flex flex-col gap-3 lg:gap-3.5"
      >
        <div class="flex items-center justify-between gap-3">
          <span
            class="inline-flex items-center px-2.5 py-0.5 md:px-3 md:py-1 rounded-full font-label text-label-sm transition-colors"
            [class]="activeTheme().badgeClass"
          >
            {{ activeTheme().badgeText }}
          </span>

          <div
            class="flex items-center gap-1.5"
            role="tablist"
            aria-label="Selecionar foto"
          >
            @for (slide of slides(); track $index) {
              <button
                type="button"
                role="tab"
                (click)="goToSlide($index)"
                [attr.aria-label]="'Foto ' + ($index + 1)"
                [attr.aria-selected]="currentSlide() === $index"
                class="h-1.5 rounded-full transition-all duration-300"
                [class]="
                  currentSlide() === $index
                    ? 'w-5 bg-white'
                    : 'w-1.5 bg-white/50 hover:bg-white/75'
                "
              ></button>
            }
          </div>
        </div>

        <h1
          class="font-display text-display-lg-mobile md:text-headline-lg lg:text-display-lg text-white text-balance max-w-3xl"
        >
          {{ activeTheme().heroTitle }}
        </h1>

        <p
          class="font-body text-body-md lg:text-body-lg text-white/90 text-pretty max-w-xl"
        >
          {{ activeTheme().heroSubtitle }}
        </p>

        <a
          [href]="whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 px-5 py-3 lg:px-6 rounded-lg bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-95 transition-opacity whitespace-nowrap"
        >
          <mat-icon
            aria-hidden="true"
            class="!text-[20px] !w-[20px] !h-[20px] leading-none"
            >chat</mat-icon
          >
          <span>Chamar no WhatsApp agora</span>
        </a>
      </div>
    </section>
  `,
})
export class HeroCarousel {
  readonly baseSlides = input.required<HeroSlide[]>();
  readonly effects = input(true);
  readonly activeTheme = input.required<SeasonalTheme>();

  protected readonly currentSlide = signal(0);
  protected readonly failedSlides = signal<Set<number>>(new Set());

  protected readonly slides = computed<HeroSlide[]>(() => {
    const theme = this.activeTheme();
    const base = this.baseSlides();
    // Se a foto já está na sequência, troque sua posição com a da capa.
    return base.map((slide, index) => {
      if (index === 0) return {src: theme.heroPhoto, alt: theme.heroAlt};
      return slide.src === theme.heroPhoto ? base[0] : slide;
    });
  });

  protected readonly whatsappHref = buildWhatsappUrl(SITE_CONFIG.mensagens.carrossel);

  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly reducedMotion = isPlatformBrowser(this.platformId)
    ? window.matchMedia?.('(prefers-reduced-motion: reduce)')
    : undefined;
  private autoTimer: ReturnType<typeof setInterval> | null = null;
  private touchStartX = 0;

  constructor() {
    const onMotionChange = () => this.restartAutoPlay();
    this.reducedMotion?.addEventListener('change', onMotionChange);

    effect(() => {
      // Reset carousel to slide 0 whenever the seasonal theme changes
      const activeKey = this.activeTheme().key;
      if (activeKey) {
        this.currentSlide.set(0);
        this.failedSlides.set(new Set());
        this.restartAutoPlay();
      }
    });

    this.destroyRef.onDestroy(() => {
      this.reducedMotion?.removeEventListener('change', onMotionChange);
      this.clearAutoPlay();
    });
  }

  protected goToSlide(index: number): void {
    const total = this.slides().length;
    if (!total) {
      return;
    }
    this.currentSlide.set((index + total) % total);
    this.restartAutoPlay();
  }

  protected prevSlide(): void {
    this.goToSlide(this.currentSlide() - 1);
  }

  protected nextSlide(): void {
    this.goToSlide(this.currentSlide() + 1);
  }

  protected onTouchStart(event: TouchEvent): void {
    if (event.changedTouches.length > 0) {
      this.touchStartX = event.changedTouches[0].screenX;
    }
  }

  protected onTouchEnd(event: TouchEvent): void {
    if (event.changedTouches.length === 0) {
      return;
    }
    const diff = event.changedTouches[0].screenX - this.touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
    }
  }

  protected markSlideFailed(index: number): void {
    this.failedSlides.update((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }

  private clearAutoPlay(): void {
    if (this.autoTimer !== null) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }

  private restartAutoPlay(): void {
    this.clearAutoPlay();
    if (!isPlatformBrowser(this.platformId) || this.reducedMotion?.matches) {
      return;
    }
    this.autoTimer = setInterval(() => {
      const total = this.slides().length;
      if (total > 1) {
        this.currentSlide.update((idx) => (idx + 1) % total);
      }
    }, 4500);
  }
}
