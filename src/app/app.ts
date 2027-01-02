import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {Meta, Title} from '@angular/platform-browser';
import {HeroCarousel} from './components/hero-carousel';
import {ServicesGrid} from './components/services-grid';
import {SiteHeader} from './components/site-header';
import {
  BASE_HERO_SLIDES,
  INFO_HIGHLIGHTS,
  SERVICES,
  buildWhatsappUrl,
} from './data/catalog';
import {ThemeScheduler} from './services/theme-scheduler.service';
import {SITE_CONFIG} from './data/site-config';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, HeroCarousel, ServicesGrid, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly config = SITE_CONFIG;
  protected readonly scheduler = inject(ThemeScheduler);
  protected readonly baseSlides = BASE_HERO_SLIDES;
  protected readonly services = SERVICES;
  protected readonly highlights = INFO_HIGHLIGHTS;

  protected readonly whatsappGeneralHref = buildWhatsappUrl();
  protected readonly whatsappOrderHref = buildWhatsappUrl(this.config.mensagens.botaoFlutuante);

  constructor() {
    const {empresa, seo} = this.config;
    const meta = inject(Meta);
    inject(Title).setTitle(seo.titulo);
    meta.updateTag({name: 'description', content: seo.descricao});
    meta.updateTag({property: 'og:title', content: seo.titulo});
    meta.updateTag({property: 'og:description', content: seo.descricao});
    if (empresa.autor) {
      meta.updateTag({name: 'author', content: empresa.autor});
    } else {
      meta.removeTag('name="author"');
    }
  }
}
