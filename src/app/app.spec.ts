import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {vi} from 'vitest';
import {App} from './app';
import {SEASONAL_THEMES, SERVICES, buildWhatsappUrl} from './data/catalog';
import {SITE_CONFIG, parseSiteConfig} from './data/site-config';

const calendar = {
  temaPadrao: 'normal',
  fusoHorario: 'America/Fortaleza',
  campanhas: [
    {tema: 'natal', inicio: '2027-12-25', fim: '2027-12-25', ativo: true, prioridade: 1},
  ],
};

describe('Vitrine', () => {
  const original = {...SITE_CONFIG};

  beforeEach(() => {
    // Os testes da grade também devem rodar quando a loja ocultar os serviços.
    SITE_CONFIG.secoes = {servicos: {...original.secoes.servicos, ativa: true}};
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  afterEach(() => {
    Object.assign(SITE_CONFIG, original);
    TestBed.inject(HttpTestingController).verify();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  function render() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const request = TestBed.inject(HttpTestingController).expectOne('config/temas.json');
    return {fixture, page, request};
  }

  it('usa o contato configurado nos atalhos e as mensagens específicas dos cartões', () => {
    const {page, request} = render();
    request.flush(calendar);
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]'));
    const {contato, mensagens} = SITE_CONFIG;
    const texts = [
      mensagens.cabecalho, mensagens.carrossel, ...SERVICES.map(s => s.whatsappText),
      '', mensagens.botaoFlutuante,
    ];
    expect(links.length).toBe(texts.length);
    links.forEach((link, i) => {
      const url = new URL(link.href);
      expect(url.pathname).toBe('/' + contato.whatsapp);
      expect(url.searchParams.get('text')).toBe(texts[i] || null);
    });
  });

  it('associa cada preço de impressão à opção e à unidade corretas', () => {
    const {page, request} = render();
    request.flush(calendar);
    const cards = Array.from(page.querySelectorAll('article'));
    const card = (title: string) =>
      cards.find(item => item.querySelector('h3')?.textContent?.trim() === title)!;
    const prices = (title: string) =>
      Array.from(card(title).querySelectorAll('dl > div'), entry => [
        entry.querySelector('dt')?.textContent?.trim(),
        entry.querySelector('dd')?.textContent?.replace(/\s+/g, ''),
      ]);
    expect(prices('Impressão de Foto')).toEqual([['Por folha A4', 'R$5,00']]);
    expect(prices('Impressão Comum')).toEqual([
      ['Preto e branco', 'R$0,50/pág.'],
      ['Colorida', 'R$1,00/pág.'],
    ]);
    expect(prices('Livreto')).toEqual(prices('Impressão Comum'));
    expect(card('Livreto').textContent).toContain('Até 20 folhas (80 páginas)');
  });

  it('personaliza a seção e mantém a marca textual quando a imagem falha', () => {
    SITE_CONFIG.logo = {imagem: 'images/marca.png', textoAlternativo: 'Marca da loja'};
    SITE_CONFIG.secoes = {servicos: {ativa: true, titulo: 'Catálogo', subtitulo: ''}};
    const {page, fixture, request} = render();
    request.flush(calendar);
    const logo = page.querySelector<HTMLImageElement>('header img')!;
    expect(logo.alt).toBe('Marca da loja');
    logo.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(page.querySelector('header img')).toBeNull();
    expect(page.querySelector('header')?.textContent).toContain(SITE_CONFIG.empresa.nome);
    expect(page.querySelector('#sec-precos')?.textContent?.trim()).toBe('Catálogo');
    expect(page.querySelector('#sec-precos + p')).toBeNull();
  });

  it('oculta a grade e atualiza a identidade, os contatos e os metadados', () => {
    Object.assign(SITE_CONFIG, parseSiteConfig({
      empresa: {nome: 'Ateliê', autor: 'Equipe', subtitulo: 'Bordados'},
      contato: {...original.contato, email: 'teste@example.org'},
      endereco: {exibir: true, cidade: 'Fortaleza'},
      secoes: {servicos: {ativa: false}},
      seo: {titulo: 'Vitrine', descricao: 'Descrição da loja'},
    }));
    const {page, fixture, request} = render();
    request.flush({...calendar, temaManual: 'natal'});
    fixture.detectChanges();
    expect(page.querySelector('app-services-grid')).toBeNull();
    expect(page.querySelector('header')?.textContent).toContain('Ateliê');
    expect(page.querySelector('h1')?.textContent).toContain('Natal');
    expect(page.querySelector('footer address')?.textContent).toBe('Fortaleza');
    expect(page.querySelector('footer a[href="mailto:teste@example.org"]')).toBeTruthy();
    expect(page.querySelectorAll('a[href^="https://wa.me/"]').length).toBe(4);
    expect(document.title).toBe('Vitrine');
    expect(document.querySelector('meta[name="author"]')?.getAttribute('content')).toBe('Equipe');
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe('Vitrine');
    expect(document.querySelector('meta[property="og:description"]')?.getAttribute('content'))
      .toBe('Descrição da loja');
  });

  it('mantém o tema Normal e o contato mesmo se o calendário não carregar', () => {
    const {page, fixture, request} = render();
    request.flush('', {status: 404, statusText: 'Not Found'});
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toContain(SEASONAL_THEMES[0].heroTitle);
    expect(page.querySelector('header nav')).toBeNull();
    expect(page.querySelector('header a')).toBeTruthy();
    expect(page.querySelector('app-theme-overlay')).toBeNull();
  });

  it('troca de tema à meia-noite e ao voltar à aba sem perder filtro, preços e links', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2027-12-25T02:59:59Z'));
    const {page, fixture, request} = render();
    request.flush(calendar);
    const buttons = page.querySelectorAll<HTMLButtonElement>('app-services-grid button');
    buttons[2].click();
    page.querySelector<HTMLButtonElement>('[aria-label="Próxima foto"]')!.click();
    fixture.detectChanges();
    expect(page.querySelector('[aria-label="Foto 2"]')?.getAttribute('aria-selected')).toBe('true');
    vi.advanceTimersByTime(1000);
    fixture.detectChanges();
    expect(page.querySelector('[aria-label="Foto 1"]')?.getAttribute('aria-selected')).toBe('true');
    expect(page.querySelector('h1')?.textContent).toContain('Natal');
    expect(page.querySelector('app-theme-overlay')?.getAttribute('aria-hidden')).toBe('true');
    const filtered = SERVICES.filter(service => service.category === 'bordado');
    const cards = page.querySelectorAll('article');
    expect(cards.length).toBe(filtered.length);
    filtered.forEach((service, i) => {
      expect(cards[i].textContent).toContain(service.priceValue);
      expect(cards[i].querySelector('a')?.href).toBe(buildWhatsappUrl(service.whatsappText));
    });
    vi.setSystemTime(new Date('2027-12-26T03:00:00Z'));
    document.dispatchEvent(new Event('visibilitychange'));
    fixture.detectChanges();
    expect(page.querySelector('app-theme-overlay')).toBeNull();
    expect(buttons[2].getAttribute('aria-selected')).toBe('true');
    fixture.destroy();
  });

  it('acompanha a redução de movimento sem perder a foto atual nem a navegação manual', () => {
    vi.useFakeTimers();
    const motion = Object.assign(new EventTarget(), {matches: false});
    vi.stubGlobal('matchMedia', () => motion);
    const {page, fixture, request} = render();
    request.flush({...calendar, temaManual: 'natal'});
    fixture.detectChanges();
    const selected = () => page.querySelector('app-hero-carousel [aria-selected="true"]')
      ?.getAttribute('aria-label');

    vi.advanceTimersByTime(4500);
    fixture.detectChanges();
    expect(selected()).toBe('Foto 2');
    motion.matches = true;
    motion.dispatchEvent(new Event('change'));
    vi.advanceTimersByTime(4500);
    fixture.detectChanges();
    expect(selected()).toBe('Foto 2');

    page.querySelector<HTMLButtonElement>('[aria-label="Próxima foto"]')!.click();
    vi.advanceTimersByTime(4500);
    fixture.detectChanges();
    expect(selected()).toBe('Foto 3');
    motion.matches = false;
    motion.dispatchEvent(new Event('change'));
    vi.advanceTimersByTime(4500);
    fixture.detectChanges();
    expect(selected()).toBe('Foto 4');
    fixture.destroy();
  });

  for (const theme of SEASONAL_THEMES) {
    it('mostra quatro fotos distintas e o destaque correto para ' + theme.label, () => {
      const {page, fixture, request} = render();
      request.flush({...calendar, temaManual: theme.key, efeitos: false});
      fixture.detectChanges();
      const images = Array.from(page.querySelectorAll<HTMLImageElement>('app-hero-carousel img'));
      expect(new Set(images.map(image => image.src)).size).toBe(4);
      expect(images[0].getAttribute('src')).toBe(theme.heroPhoto);
      expect(images[0].alt).toBe(theme.heroAlt);
      expect(page.querySelector('h1')?.textContent).toContain(theme.heroTitle);
      expect(page.querySelector('app-theme-overlay')).toBeNull();
    });
  }
});
