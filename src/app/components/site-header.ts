import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  SeasonalTheme,
  SeasonalThemeKey,
  buildWhatsappUrl,
} from '../data/catalog';

@Component({
  selector: 'app-site-header',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-40 bg-facade-card border-b border-espresso-border">
      <div
        class="max-w-6xl mx-auto px-4 md:px-8 py-3 md:py-3.5 flex items-center justify-between gap-3 md:gap-4"
      >
        <div class="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
          <p class="font-display text-title-lg text-espresso leading-tight whitespace-nowrap shrink-0">
            Ponto &amp; Papel
          </p>
          <p class="font-body text-label-sm text-espresso-muted whitespace-nowrap">
            <span class="sm:hidden">Papelaria &amp; Bordado</span>
            <span class="hidden sm:inline">Papelaria &amp; Bordado Eletrônico</span>
          </p>
        </div>

        <a
          [href]="whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 md:px-4 md:py-2.5 rounded-lg bg-whatsapp text-on-whatsapp font-label text-label-md hover:opacity-95 transition-opacity whitespace-nowrap"
        >
          <mat-icon
            aria-hidden="true"
            class="!text-[18px] !w-[18px] !h-[18px] leading-none"
            >chat</mat-icon
          >
          <span>WhatsApp</span>
        </a>
      </div>

      <nav
        aria-label="Temas sazonais"
        class="border-t border-espresso-border bg-facade-soft"
      >
        <div
          class="max-w-6xl mx-auto px-4 md:px-8 py-2 md:py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar"
        >
          @for (theme of themes(); track theme.key) {
            <button
              type="button"
              (click)="themeChange.emit(theme.key)"
              [attr.aria-pressed]="activeThemeKey() === theme.key"
              class="shrink-0 px-3 md:px-3.5 py-1 rounded-full font-label text-label-sm transition-colors whitespace-nowrap"
              [class]="
                activeThemeKey() === theme.key
                  ? theme.activeBtnClass
                  : 'bg-facade-card text-espresso border border-espresso-border hover:bg-facade-normal'
              "
            >
              {{ theme.label }}
            </button>
          }
        </div>
      </nav>
    </header>
  `,
})
export class SiteHeader {
  readonly themes = input.required<SeasonalTheme[]>();
  readonly activeThemeKey = input.required<SeasonalThemeKey>();
  readonly themeChange = output<SeasonalThemeKey>();

  protected readonly whatsappHref = buildWhatsappUrl(
    'Olá! Vim pelo site e quero fazer um pedido.',
  );
}
