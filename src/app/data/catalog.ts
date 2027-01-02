import {SITE_CONFIG} from './site-config';

export type SeasonalThemeKey =
  | 'normal'
  | 'natal'
  | 'pascoa'
  | 'carnaval'
  | 'maes'
  | 'criancas'
  | 'aulas';

export type ServiceCategory = 'todos' | 'impressao' | 'bordado';

export interface SeasonalTheme {
  key: SeasonalThemeKey;
  label: string;
  bgClass: string;
  badgeClass: string;
  badgeText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPhoto: string;
  heroAlt: string;
}

export interface HeroSlide {
  src: string;
  alt: string;
}

interface ServicePrice {
  priceLabel: string;
  priceValue: string;
}

export interface ServiceItem extends ServicePrice {
  id: string;
  category: Exclude<ServiceCategory, 'todos'>;
  title: string;
  description: string;
  additionalPrices?: ServicePrice[];
  priceUnit?: string;
  image: string;
  imageAlt: string;
  whatsappText: string;
  icon: string;
}

export interface InfoHighlight {
  icon: string;
  title: string;
  subtitle: string;
}

export const WHATSAPP_NUMBER = SITE_CONFIG.contato.whatsapp;

export function buildWhatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroStudio: 'images/hero_studio_1798632470050.jpg',
  bordadoToalha: 'images/bordado_toalha_1798632470564.jpg',
  impressaoFotos: 'images/impressao_fotos_1798632470254.jpg',
  patchTermocolante: 'images/patch_termocolante_1798632472570.jpg',
  cartoesLivretos: 'images/cartoes_livretos_1798632472770.jpg',
  natalEditorial: 'images/natal_editorial_1798632471150.jpg',
} as const;

export const SEASONAL_THEMES: SeasonalTheme[] = [
  {
    key: 'normal',
    label: 'Normal',
    bgClass: 'bg-facade-normal',
    badgeClass: 'bg-sage text-on-sage border border-sage',
    badgeText: 'Atendimento direto',
    heroTitle: 'Impressão e bordado com preço na hora.',
    heroSubtitle:
      'Escolha o serviço abaixo e envie sua foto, arquivo ou nome direto pelo WhatsApp.',
    heroPhoto: IMAGES.heroStudio,
    heroAlt: 'Mesa de papelaria e bordado eletrônico com amostras reais',
  },
  {
    key: 'natal',
    label: 'Natal',
    bgClass: 'bg-winter-ice',
    badgeClass:
      'bg-winter-ribbon text-on-winter-ribbon border border-winter-ribbon',
    badgeText: 'Edição de Natal',
    heroTitle: 'Presentes bordados e impressões de Natal.',
    heroSubtitle:
      'Escolha o serviço abaixo e envie sua foto, arquivo ou nome direto pelo WhatsApp.',
    heroPhoto: IMAGES.natalEditorial,
    heroAlt: 'Presentes de Natal bordados com fita vermelha e tags artesanais',
  },
  {
    key: 'pascoa',
    label: 'Páscoa',
    bgClass: 'bg-pascoa-bg',
    badgeClass:
      'bg-pascoa-accent text-on-pascoa-accent border border-pascoa-accent',
    badgeText: 'Especial de Páscoa',
    heroTitle: 'Tags, cartões e toalhinhas de Páscoa.',
    heroSubtitle:
      'Escolha o serviço abaixo e envie sua foto, arquivo ou nome direto pelo WhatsApp.',
    heroPhoto: IMAGES.heroStudio,
    heroAlt: 'Mesa do ateliê com linhas, papéis e máquina de costura',
  },
  {
    key: 'carnaval',
    label: 'Carnaval',
    bgClass: 'bg-carnaval-bg',
    badgeClass:
      'bg-carnaval-accent text-on-carnaval-accent border border-carnaval-accent',
    badgeText: 'Edição de Carnaval',
    heroTitle: 'Patches termocolantes e abadás bordados.',
    heroSubtitle:
      'Escolha o serviço abaixo e envie sua foto, arquivo ou nome direto pelo WhatsApp.',
    heroPhoto: IMAGES.patchTermocolante,
    heroAlt: 'Emblemas bordados sobre uma mesa de trabalho',
  },
  {
    key: 'maes',
    label: 'Dia das Mães',
    bgClass: 'bg-maes-bg',
    badgeClass:
      'bg-maes-accent text-on-maes-accent border border-maes-accent',
    badgeText: 'Dia das Mães',
    heroTitle: 'Toalhas bordadas e fotos para o Dia das Mães.',
    heroSubtitle:
      'Escolha o serviço abaixo e envie sua foto, arquivo ou nome direto pelo WhatsApp.',
    heroPhoto: IMAGES.bordadoToalha,
    heroAlt: 'Toalha bordada com nome personalizado para o Dia das Mães',
  },
  {
    key: 'criancas',
    label: 'Dia das Crianças',
    bgClass: 'bg-criancas-bg',
    badgeClass:
      'bg-criancas-accent text-on-criancas-accent border border-criancas-accent',
    badgeText: 'Dia das Crianças',
    heroTitle: 'Patches divertidos e kits personalizados.',
    heroSubtitle:
      'Escolha o serviço abaixo e envie sua foto, arquivo ou nome direto pelo WhatsApp.',
    heroPhoto: IMAGES.patchTermocolante,
    heroAlt: 'Patches termocolantes e emblemas bordados personalizados',
  },
  {
    key: 'aulas',
    label: 'Volta às Aulas',
    bgClass: 'bg-aulas-bg',
    badgeClass:
      'bg-aulas-accent text-on-aulas-accent border border-aulas-accent',
    badgeText: 'Volta às Aulas',
    heroTitle: 'Nome em uniformes, toalhas e apostilas.',
    heroSubtitle:
      'Escolha o serviço abaixo e envie sua foto, arquivo ou nome direto pelo WhatsApp.',
    heroPhoto: IMAGES.bordadoToalha,
    heroAlt: 'Bordado eletrônico de nome em uniformes e toalhas escolares',
  },
];

export const BASE_HERO_SLIDES: HeroSlide[] = [
  {
    src: IMAGES.heroStudio,
    alt: 'Mesa de papelaria e bordado eletrônico com amostras reais',
  },
  {
    src: IMAGES.bordadoToalha,
    alt: 'Bordado eletrônico de nomes em toalhas e camisas',
  },
  {
    src: IMAGES.impressaoFotos,
    alt: 'Impressão de fotos em papel fotográfico',
  },
  {
    src: IMAGES.patchTermocolante,
    alt: 'Patches de bordado termocolante personalizados',
  },
];

const PRINT_PRICES_PER_PAGE = {
  priceLabel: 'Preto e branco',
  priceValue: 'R$ 0,50',
  additionalPrices: [{priceLabel: 'Colorida', priceValue: 'R$ 1,00'}],
  priceUnit: '/pág.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'impressao-foto',
    category: 'impressao',
    title: 'Impressão de Foto',
    description: 'Impressão em papel fotográfico no formato A4.',
    priceLabel: 'Por folha A4',
    priceValue: 'R$ 5,00',
    image: IMAGES.impressaoFotos,
    imageAlt: 'Impressão fotográfica em papel brilho e fosco',
    whatsappText: 'Olá! Quero encomendar Impressão de Foto.',
    icon: 'photo_library',
  },
  {
    id: 'impressao-documento',
    category: 'impressao',
    title: 'Impressão Comum',
    description: 'Documentos, boletos e apostilas em papel branco ou rústico.',
    ...PRINT_PRICES_PER_PAGE,
    image: IMAGES.cartoesLivretos,
    imageAlt: 'Impressão de documentos coloridos e preto e branco',
    whatsappText: 'Olá! Preciso imprimir documentos.',
    icon: 'description',
  },
  {
    id: 'livreto',
    category: 'impressao',
    title: 'Livreto',
    description: 'Até 20 folhas (80 páginas), com dobra e grampo central.',
    ...PRINT_PRICES_PER_PAGE,
    image: IMAGES.cartoesLivretos,
    imageAlt: 'Livreto grampeado com capa personalizada',
    whatsappText: 'Olá! Quero um orçamento de Livreto.',
    icon: 'menu_book',
  },
  {
    id: 'cartao-visita',
    category: 'impressao',
    title: 'Cartão de Visita',
    description: 'Couche 300g com cantos arredondados e acabamento limpo.',
    priceLabel: 'Pacote 100 un.',
    priceValue: 'R$ 49,90',
    image: IMAGES.heroStudio,
    imageAlt: 'Cartão de visita com cantos arredondados',
    whatsappText:
      'Olá! Quero encomendar Cartão de Visita com cantos arredondados.',
    icon: 'badge',
  },
  {
    id: 'bordado-nomes',
    category: 'bordado',
    title: 'Bordado de Nomes',
    description: 'Personalização eletrônica em toalhas, uniformes e camisas.',
    priceLabel: 'Por peça',
    priceValue: 'R$ 22,00',
    image: IMAGES.bordadoToalha,
    imageAlt: 'Bordado eletrônico de nome em toalha e camisa',
    whatsappText: 'Olá! Quero bordar nome em toalha ou camisa.',
    icon: 'checkroom',
  },
  {
    id: 'patch-termocolante',
    category: 'bordado',
    title: 'Patch Termocolante',
    description: 'Brasões, logotipos e nomes prontos para aplicar com ferro.',
    priceLabel: 'A partir de',
    priceValue: 'R$ 16,00',
    priceUnit: '/un.',
    image: IMAGES.patchTermocolante,
    imageAlt: 'Patch de bordado termocolante recortado',
    whatsappText: 'Olá! Quero encomendar Patch de Bordado Termocolante.',
    icon: 'verified',
  },
];

export const INFO_HIGHLIGHTS: InfoHighlight[] = [
  {
    icon: 'bolt',
    title: 'Entrega rápida',
    subtitle: 'Documentos no mesmo dia',
  },
  {
    icon: 'payments',
    title: 'Pix ou Cartão',
    subtitle: 'Pagamento na retirada',
  },
  {
    icon: 'storefront',
    title: 'Balcão ou Envio',
    subtitle: 'Combine pelo WhatsApp',
  },
];
