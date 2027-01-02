import settings from '../../../public/config/geral.json';

function invalid(path: string, reason: string): never {
  throw new Error(`public/config/geral.json — ${path}: ${reason}`);
}

function group(value: unknown, path: string): Record<string, unknown> {
  if (value === undefined) return {};
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    invalid(path, 'informe um objeto JSON.');
  }
  return value as Record<string, unknown>;
}

export function parseSiteConfig(input: unknown) {
  const root = group(input, 'configuração');

  function section(path: string) {
    const fields = path.split('.').reduce(
      (parent, key) => group(parent[key], path),
      root,
    );
    return {
      text(key: string, fallback = '') {
        const value = fields[key];
        if (value == null) return fallback;
        if (typeof value !== 'string') invalid(`${path}.${key}`, 'use texto entre aspas.');
        return value.trim() || fallback;
      },
      flag(key: string, fallback: boolean) {
        const value = fields[key];
        if (value === undefined) return fallback;
        if (typeof value !== 'boolean') invalid(`${path}.${key}`, 'use true ou false.');
        return value;
      },
    };
  }

  const company = section('empresa');
  const logo = section('logo');
  const contact = section('contato');
  const address = section('endereco');
  const messages = section('mensagens');
  const services = section('secoes.servicos');
  const seo = section('seo');

  const nome = company.text('nome');
  if (!nome) invalid('empresa.nome', 'informe o nome da loja.');
  const subtitulo = company.text('subtitulo');
  const whatsapp = contact.text('whatsapp');
  if (!/^[1-9]\d{7,14}$/.test(whatsapp)) {
    invalid('contato.whatsapp', 'use de 8 a 15 dígitos com o código do país, sem pontuação.');
  }
  const email = contact.text('email');
  if (email && !/^[^@\s?#]+@[^@\s?#]+\.[^@\s?#]+$/.test(email)) {
    invalid('contato.email', 'informe um e-mail ou deixe o valor como null.');
  }
  const imagem = logo.text('imagem');
  if (imagem && (
    !imagem.startsWith('images/') ||
    /[\\?#%]/.test(imagem) ||
    imagem.split('/').some(part => !part.trim() || part === '..' || part === '.')
  )) {
    invalid('logo.imagem', 'use um caminho relativo como images/logo.png.');
  }

  const street = ['logradouro', 'numero', 'complemento']
    .map(key => address.text(key)).filter(Boolean).join(', ');
  const city = [address.text('cidade'), address.text('estado')].filter(Boolean).join('/');
  const cep = address.text('cep');
  const parts = [street, address.text('bairro'), city, cep && `CEP ${cep}`];
  const ativa = services.flag('ativa', true);
  const titulo = services.text('titulo', 'Serviços e Preços');

  return {
    empresa: {
      nome, subtitulo,
      subtituloCurto: company.text('subtituloCurto', subtitulo),
      autor: company.text('autor'),
    },
    logo: {imagem, textoAlternativo: logo.text('textoAlternativo', nome)},
    contato: {whatsapp, email},
    endereco: address.flag('exibir', false) ? parts.filter(Boolean).join(' — ') : '',
    mensagens: {
      cabecalho: messages.text('cabecalho'),
      carrossel: messages.text('carrossel'),
      botaoFlutuante: messages.text('botaoFlutuante'),
    },
    secoes: {servicos: {ativa, titulo, subtitulo: services.text('subtitulo')}},
    seo: {
      titulo: seo.text('titulo', ativa ? `${nome} — ${titulo}` : nome),
      descricao: seo.text('descricao', [nome, subtitulo].filter(Boolean).join(' — ')),
    },
  };
}

export const SITE_CONFIG = parseSiteConfig(settings);
