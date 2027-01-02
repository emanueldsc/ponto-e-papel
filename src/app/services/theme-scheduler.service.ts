import {DOCUMENT, isPlatformBrowser} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {
  DestroyRef,
  Injectable,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {SEASONAL_THEMES, SeasonalTheme} from '../data/catalog';

function findTheme(key: unknown) {
  return SEASONAL_THEMES.find(theme => theme.key === key);
}

const normal = findTheme('normal')!;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function storeDate(now: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  return ['year', 'month', 'day']
    .map(type => parts.find(part => part.type === type)?.value)
    .join('-');
}

export function resolveTheme(config: unknown, now: Date): SeasonalTheme {
  if (!isRecord(config)) return normal;
  const {temaPadrao, temaManual, fusoHorario, campanhas, efeitos} = config;
  const fallback = findTheme(temaPadrao);
  if (
    !fallback ||
    typeof fusoHorario !== 'string' ||
    !Array.isArray(campanhas) ||
    (efeitos !== undefined && typeof efeitos !== 'boolean')
  ) {
    return normal;
  }

  let today: string;
  try {
    today = storeDate(now, fusoHorario);
  } catch {
    return normal;
  }
  if (temaManual != null) return findTheme(temaManual) ?? normal;

  let selected = fallback;
  let priority = -Infinity;
  for (const campaign of campanhas) {
    if (!isRecord(campaign)) continue;
    const {tema, inicio, fim, ativo, prioridade} = campaign;
    const theme = findTheme(tema);
    if (
      ativo !== true || !theme ||
      !isDate(inicio) || !isDate(fim) ||
      inicio > today || fim < today ||
      typeof prioridade !== 'number' || !Number.isSafeInteger(prioridade) ||
      prioridade <= priority
    ) {
      continue;
    }
    selected = theme;
    priority = prioridade;
  }
  return selected;
}

@Injectable({providedIn: 'root'})
export class ThemeScheduler {
  private readonly config = signal<unknown>(null);
  private readonly now = signal(new Date());
  readonly theme = computed(() => resolveTheme(this.config(), this.now()));
  readonly effects = computed(() => {
    const config = this.config();
    return isRecord(config) && config['efeitos'] !== false;
  });

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    const document = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);
    inject(HttpClient).get<unknown>('config/temas.json', {timeout: 8000})
      .pipe(takeUntilDestroyed(destroyRef))
      .subscribe({
        next: config => {
          this.now.set(new Date());
          this.config.set(config);
        },
        error: () => this.config.set(null),
      });

    // Reavaliar no início de cada minuto, sem buscar o arquivo novamente.
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      clearTimeout(timer);
      if (document.hidden) return;
      this.now.set(new Date());
      timer = setTimeout(refresh, 60_000 - Date.now() % 60_000);
    };
    refresh();
    document.addEventListener('visibilitychange', refresh);
    destroyRef.onDestroy(() => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
    });
  }
}
