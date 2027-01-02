# Histórico de alterações

Registre primeiro as mudanças mais recentes. Inclua a data, o efeito para quem usa ou mantém o site e, quando útil, a referência ao código. Mantenha as pendências em [TASKS.md](TASKS.md).

## 2027-01-02

### Atendimento e impressão

- [Livreto](../content/livreto.md) passou a custar R$ 0,50 por página em preto e branco ou R$ 1,00 por página colorida, com limite de 20 folhas (80 páginas) por livreto.
- Atualizado o número de atendimento em [geral.json](../public/config/geral.json) para todos os atalhos e pedidos.
- [Impressão de Foto](../content/impressao-foto.md) passou a custar R$ 5,00 por folha A4. [Impressão Comum](../content/impressao-documento.md) em papel branco ou rústico custa R$ 0,50 por página em preto e branco ou R$ 1,00 por página colorida.

### Configurações gerais

- A [configuração da loja](../public/config/geral.json) reúne marca, subtítulos, WhatsApp, e-mail, endereço, mensagens dos atalhos, seção de serviços e metadados. O [guia da funcionalidade 003](funcionalidades/003-configuracoes-gerais.md) explica o preenchimento e a publicação.
- A pré-renderização valida os dados e inclui os contatos e metadados no HTML. A marca textual substitui imagens indisponíveis. Os seis preços e as mensagens de pedido foram preservados.

### Temas agendados

- O [carrossel](../src/app/components/hero-carousel.ts) agora reage à mudança de preferência por movimento reduzido com a página aberta. A rotação para ou recomeça sem alterar a foto selecionada.
- A vitrine aplica os [temas por data comemorativa](funcionalidades/002-tema-por-data-comemorativa.md) conforme o [calendário da loja](../public/config/temas.json). O seletor público foi removido e o cabeçalho mantém o contato pelo WhatsApp.
- O carrossel evita fotos repetidas, exibe enfeites opcionais e respeita a preferência por movimento reduzido. A troca de campanha mantém o filtro e os preços.

### Catálogo

- Centralizadas as regras de preenchimento no [padrão dos anúncios](BUSINESS_RULES.md#padrão-dos-anúncios). O [modelo](modelos/anuncio.md) e os seis arquivos usam aspas duplas nos campos de texto e omitem a unidade quando o rótulo já explica a cobrança.
- Preenchidos os seis [anúncios em Markdown](../content/) com os dados de [`catalog.ts`](../src/app/data/catalog.ts), preservando a ordem, os preços e as mensagens de pedido.

### Documentação

- Adicionados os modelos de [funcionalidade](modelos/funcionalidade.md) e [anúncio](modelos/anuncio.md), com [instruções para trabalhar com IA](../README.md#continuar-com-ia).
- A [especificação 001](funcionalidades/001-anuncios-em-markdown.md) prevê um arquivo Markdown por anúncio diretamente em [`content/`](../content/). A vitrine continua usando o catálogo em TypeScript até a migração.

## 2026-12-30

### Documentação

- Incluídos o [guia de execução e índice dos arquivos](../README.md) e as [instruções para agentes](../AGENTS.md).
- Documentados o escopo da vitrine, a arquitetura, os padrões visuais, as regras comerciais e as tarefas de validação.
- Preparados os modelos para [iniciar](../prompts/START_SESSION.md) e [encerrar](../prompts/END_SESSION.md) sessões com IA.

### Base do projeto

- Registradas as configurações iniciais e dependências do Ponto & Papel em `f8fb476`.
- Configurado o [fluxo de publicação no GitHub Pages](../.github/workflows/deploy-pages.yml) em `690def6`, com o caminho base `/ponto-e-papel/` e a saída `dist/app/browser/`.
