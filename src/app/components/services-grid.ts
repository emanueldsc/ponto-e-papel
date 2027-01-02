import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {SITE_CONFIG} from '../data/site-config';
import {
  ServiceCategory,
  ServiceItem,
  buildWhatsappUrl,
} from '../data/catalog';

interface FilterOption {
  key: ServiceCategory;
  label: string;
}

@Component({
  selector: 'app-services-grid',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-labelledby="sec-precos" class="w-full flex flex-col">
      <div
        class="max-w-6xl mx-auto w-full px-4 md:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        <div class="min-w-0 wrap-anywhere">
          <h2
            id="sec-precos"
            class="font-headline text-headline-lg-mobile lg:text-headline-lg text-espresso"
          >
            {{ section.titulo }}
          </h2>
          @if (section.subtitulo) {
            <p class="font-body text-body-md text-espresso-muted">
              {{ section.subtitulo }}
            </p>
          }
        </div>

        <div
          class="flex shrink-0 items-center gap-2 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Filtrar serviços"
        >
          @for (option of filterOptions(); track option.key) {
            <button
              type="button"
              role="tab"
              (click)="activeFilter.set(option.key)"
              [attr.aria-selected]="activeFilter() === option.key"
              class="shrink-0 px-3 py-1.5 rounded-lg font-label text-label-sm transition-colors whitespace-nowrap"
              [class]="
                activeFilter() === option.key
                  ? 'bg-espresso text-facade-card border border-espresso'
                  : 'bg-facade-card text-espresso border border-espresso-border hover:bg-facade-soft'
              "
            >
              {{ option.label }}
            </button>
          }
        </div>
      </div>

      <div
        class="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 items-stretch"
      >
        @for (service of filteredServices(); track service.id) {
          <article
            class="group relative overflow-hidden min-h-[280px] md:min-h-[340px] lg:min-h-[360px] flex items-end bg-espresso"
          >
            @if (!failedImages().has(service.id)) {
              <img
                [src]="service.image"
                [alt]="service.imageAlt"
                referrerpolicy="no-referrer"
                (error)="markImageFailed(service.id)"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            } @else {
              <div
                class="absolute inset-0 bg-gradient-to-br from-espresso via-espresso-muted to-sage flex items-center justify-center"
                aria-hidden="true"
              >
                <mat-icon class="!text-[56px] !w-[56px] !h-[56px] text-white/30">{{
                  service.icon
                }}</mat-icon>
              </div>
            }

            <div
              class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/10"
              aria-hidden="true"
            ></div>

            <div class="relative z-10 w-full p-4 flex flex-col gap-3">
              <div>
                <h3 class="font-display text-headline-md text-white">
                  {{ service.title }}
                </h3>
                <p class="font-body text-body-md text-white/90 text-pretty">
                  {{ service.description }}
                </p>
              </div>

              <div class="flex items-end justify-between gap-3">
                <dl class="flex flex-wrap gap-x-4 gap-y-1">
                  @for (price of service.prices; track price.priceLabel) {
                    <div>
                      <dt class="font-label text-label-sm text-white/90">{{ price.priceLabel }}</dt>
                      <dd class="font-title text-title-lg text-white tabular-nums whitespace-nowrap">
                        {{ price.priceValue }}
                        @if (service.priceUnit) {
                          <span class="font-body text-label-sm text-white/90">{{ service.priceUnit }}</span>
                        }
                      </dd>
                    </div>
                  }
                </dl>

                <a
                  [href]="getWhatsappUrl(service.whatsappText)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-whatsapp text-on-whatsapp font-label text-label-md hover:opacity-95 transition-opacity whitespace-nowrap"
                >
                  <mat-icon
                    aria-hidden="true"
                    class="!text-[18px] !w-[18px] !h-[18px] leading-none"
                    >chat</mat-icon
                  >
                  <span>Pedir</span>
                </a>
              </div>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class ServicesGrid {
  readonly services = input.required<ServiceItem[]>();
  protected readonly section = SITE_CONFIG.secoes.servicos;

  protected readonly activeFilter = signal<ServiceCategory>('todos');
  protected readonly failedImages = signal<Set<string>>(new Set());

  protected readonly filterOptions = computed<FilterOption[]>(() => [
    {key: 'todos', label: `Todos (${this.services().length})`},
    {key: 'impressao', label: 'Impressão'},
    {key: 'bordado', label: 'Bordado'},
  ]);

  protected readonly filteredServices = computed(() => {
    const filter = this.activeFilter();
    return this.services()
      .filter(item => filter === 'todos' || item.category === filter)
      .map(item => ({...item, prices: [item, ...(item.additionalPrices ?? [])]}));
  });

  protected getWhatsappUrl(text: string): string {
    return buildWhatsappUrl(text);
  }

  protected markImageFailed(id: string): void {
    this.failedImages.update((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }
}
