import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {buildWhatsappUrl} from '../data/catalog';
import {SITE_CONFIG} from '../data/site-config';

@Component({
  selector: 'app-site-header',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-40 bg-facade-card border-b border-espresso-border">
      <div
        class="max-w-6xl mx-auto px-4 md:px-8 py-3 md:py-3.5 flex items-center justify-between gap-3 md:gap-4"
      >
        <div class="min-w-0 flex flex-col sm:flex-row sm:items-center sm:gap-3 wrap-anywhere">
          @if (logo.imagem && !logoFailed()) {
            <img
              [src]="logo.imagem"
              [alt]="logo.textoAlternativo"
              (error)="logoFailed.set(true)"
              class="h-10 w-auto max-w-full self-start mb-1 sm:mb-0 sm:h-12 sm:max-w-44 sm:self-center object-contain object-left"
            />
          } @else {
            <p class="font-display text-title-lg text-espresso leading-tight">
              {{ empresa.nome }}
            </p>
          }
          @if (empresa.subtituloCurto || empresa.subtitulo) {
            <p class="font-body text-label-sm text-espresso-muted">
              <span class="sm:hidden">{{ empresa.subtituloCurto }}</span>
              <span class="hidden sm:inline">{{ empresa.subtitulo }}</span>
            </p>
          }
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
    </header>
  `,
})
export class SiteHeader {
  protected readonly empresa = SITE_CONFIG.empresa;
  protected readonly logo = SITE_CONFIG.logo;
  protected readonly logoFailed = signal(false);
  protected readonly whatsappHref = buildWhatsappUrl(SITE_CONFIG.mensagens.cabecalho);
}
