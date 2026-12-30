import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {HeroCarousel} from './components/hero-carousel';
import {ServicesGrid} from './components/services-grid';
import {SiteHeader} from './components/site-header';
import {
  BASE_HERO_SLIDES,
  INFO_HIGHLIGHTS,
  SEASONAL_THEMES,
  SERVICES,
  SeasonalTheme,
  SeasonalThemeKey,
  buildWhatsappUrl,
} from './data/catalog';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, HeroCarousel, ServicesGrid, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly themes = SEASONAL_THEMES;
  protected readonly baseSlides = BASE_HERO_SLIDES;
  protected readonly services = SERVICES;
  protected readonly highlights = INFO_HIGHLIGHTS;

  protected readonly activeThemeKey = signal<SeasonalThemeKey>('normal');

  protected readonly activeTheme = computed<SeasonalTheme>(() => {
    const key = this.activeThemeKey();
    return this.themes.find((theme) => theme.key === key) ?? this.themes[0];
  });

  protected readonly whatsappGeneralHref = buildWhatsappUrl();
  protected readonly whatsappOrderHref = buildWhatsappUrl(
    'Olá! Quero fazer um pedido.',
  );

  protected onThemeChange(key: SeasonalThemeKey): void {
    this.activeThemeKey.set(key);
  }
}
