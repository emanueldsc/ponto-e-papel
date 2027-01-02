import {parseSiteConfig} from './site-config';

const base = {
  empresa: {nome: 'Ateliê', subtitulo: 'Papelaria'},
  contato: {whatsapp: '5585000000000'},
};

describe('Configurações gerais', () => {
  it('usa a marca e o subtítulo quando os campos adicionais não são informados', () => {
    const config = parseSiteConfig(base);
    expect(config.empresa.subtituloCurto).toBe('Papelaria');
    expect(config.logo).toEqual({imagem: '', textoAlternativo: 'Ateliê'});
    expect(config.endereco).toBe('');
    expect(config.secoes.servicos.ativa).toBe(true);
    expect(config.seo.titulo).toBe('Ateliê — Serviços e Preços');
    expect(config.seo.descricao).toBe('Ateliê — Papelaria');
  });

  it('omite partes vazias e só mostra o endereço quando habilitado', () => {
    const endereco = {cidade: ' Fortaleza ', complemento: '', estado: 'CE', cep: null};
    expect(parseSiteConfig({...base, endereco}).endereco).toBe('');
    expect(parseSiteConfig({...base, endereco: {...endereco, exibir: true}}).endereco)
      .toBe('Fortaleza/CE');
    expect(parseSiteConfig({...base, endereco: {exibir: true}}).endereco).toBe('');
  });

  it('remove o nome da seção do título automático quando a seção fica oculta', () => {
    const secoes = {servicos: {ativa: false, titulo: 'Produtos'}};
    expect(parseSiteConfig({...base, secoes}).seo.titulo).toBe('Ateliê');
  });

  it.each([undefined, null, '', '123', '000000000', '+55 85 00000-0000', 5585000000000])(
    'recusa o WhatsApp inválido %s', whatsapp => {
      expect(() => parseSiteConfig({...base, contato: {whatsapp}}))
        .toThrow(/geral\.json.*contato\.whatsapp/);
    },
  );

  it('indica o campo com erro na configuração', () => {
    expect(() => parseSiteConfig({...base, empresa: {nome: ' '}})).toThrow('empresa.nome');
    expect(() => parseSiteConfig({...base, contato: {...base.contato, email: 'sem-email'}}))
      .toThrow('contato.email');
    expect(() => parseSiteConfig({...base, secoes: {servicos: {ativa: 'false'}}}))
      .toThrow('secoes.servicos.ativa');
    expect(() => parseSiteConfig({...base, endereco: {exibir: 1}})).toThrow('endereco.exibir');
  });

  it('aceita imagens locais e recusa caminhos fora da pasta de imagens', () => {
    const logo = {imagem: 'images/marca/Ateliê de Papel.svg'};
    expect(parseSiteConfig({...base, logo}).logo.imagem).toBe(logo.imagem);
    for (const imagem of ['/images/logo.svg', 'https://example.org/logo.png', 'images/../x']) {
      expect(() => parseSiteConfig({...base, logo: {imagem}})).toThrow('logo.imagem');
    }
  });
});
