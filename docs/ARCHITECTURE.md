# Arquitetura da vitrine

A página usa Angular 21, TypeScript, Tailwind CSS 4 e ícones do Angular Material. Os componentes usam `OnPush` e Signals. O catálogo é local e o calendário vem de um arquivo JSON estático.

## Onde fazer cada alteração

| Área | Arquivo | Responsabilidade |
| --- | --- | --- |
| Inicialização | [main.ts](../src/main.ts) e [app.config.ts](../src/app/app.config.ts) | Inicializar a aplicação e registrar os provedores. |
| Página | [app.ts](../src/app/app.ts) e [app.html](../src/app/app.html) | Compor a página, controlar o tema e exibir destaques, rodapé e botão flutuante. |
| Cabeçalho | [site-header.ts](../src/app/components/site-header.ts) | Exibir a marca e o contato. |
| Agenda | [theme-scheduler.service.ts](../src/app/services/theme-scheduler.service.ts) | Ler o [calendário](../public/config/temas.json), validar as campanhas e expor o tema ativo e a opção de efeitos por Signals. |
| Enfeites | [theme-overlay.ts](../src/app/components/theme-overlay.ts) | Desenhar a decoração sazonal no topo do carrossel. |
| Destaques | [hero-carousel.ts](../src/app/components/hero-carousel.ts) | Alternar fotos com temporizador, setas, indicadores e gestos de toque. |
| Catálogo visual | [services-grid.ts](../src/app/components/services-grid.ts) | Controlar o filtro de categoria e montar os cartões e links de pedido. |
| Configuração geral | [site-config.ts](../src/app/data/site-config.ts) | Importar [geral.json](../public/config/geral.json), validar os campos e fornecer `SITE_CONFIG`. |
| Dados | [catalog.ts](../src/app/data/catalog.ts) | Definir tipos, temas, imagens, serviços, avisos comerciais e URLs do WhatsApp. |
| Aparência e metadados | [styles.css](../src/styles.css) e [index.html](../src/index.html) | Definir estilos globais, fontes e a estrutura do documento. O componente raiz define os metadados da loja. |

Os componentes em [components/](../src/app/components/) incluem o próprio HTML no arquivo TypeScript. O componente raiz mantém seu HTML separado.

## Fluxo de dados

- **Configuração geral.** O TypeScript importa o JSON com `resolveJsonModule`. A validação roda ao carregar o módulo, inclusive na pré-renderização. Uma falha interrompe a compilação. A página usa `Title` e `Meta` para gerar o título, a descrição, o autor opcional e os campos Open Graph. O navegador recebe a mesma configuração no código compilado. Não há requisição HTTP para `geral.json`.
- **Tema.** A pré-renderização usa Normal. No navegador, `ThemeScheduler` obtém `config/temas.json` por HTTP, relativo à base do site. A função `resolveTheme` recebe o calendário e o instante atual e aplica as [regras da agenda](funcionalidades/002-tema-por-data-comemorativa.md). O serviço verifica a data na virada de cada minuto e quando a aba volta a ficar visível. A aplicação libera o temporizador e o evento ao destruir o serviço.
- **Carrossel.** A mudança de tema traz a capa à primeira posição, sem repetir fotos, e reinicia a rotação de 4,5 segundos. Com redução de movimento, a navegação é manual.
- **Filtro.** Quando `secoes.servicos.ativa` é verdadeiro, a grade recebe `SERVICES` e calcula `filteredServices` a partir de `activeFilter`. Para incluir um serviço em uma categoria existente, adicione um item ao catálogo. Uma categoria nova também exige revisar `ServiceCategory` e `filterOptions`.
- **Contato.** Os componentes chamam `buildWhatsappUrl`. A função usa `WHATSAPP_NUMBER`, derivado de `contato.whatsapp` em `geral.json`, e codifica o texto com `encodeURIComponent`.

## Imagens e publicação

O [angular.json](../angular.json) copia [public/](../public/) para a saída do navegador. Para uma foto nova, salve o arquivo em [public/images/](../public/images/) e use `images/nome-do-arquivo.jpg` no catálogo. A barra inicial apontaria para a raiz do domínio e poderia quebrar a imagem no GitHub Pages.

O [roteador do navegador](../src/app/app.routes.ts) não define páginas adicionais. A [configuração de rotas do servidor](../src/app/app.routes.server.ts) usa `RenderMode.Prerender`. A compilação gera arquivos para navegador e servidor. O [workflow](../.github/workflows/deploy-pages.yml) publica apenas `dist/app/browser/`, com a base `/ponto-e-papel/`. Funcionalidades que dependam do [servidor Express](../src/server.ts) em execução exigem outra solução de hospedagem para essa parte.

## Testes

Os [testes da configuração](../src/app/data/site-config.spec.ts) cobrem campos obrigatórios, dados opcionais, caminhos e erros. Os [testes do calendário](../src/app/services/theme-scheduler.service.spec.ts) cobrem datas, fuso, prioridade e falhas. Os [testes da página](../src/app/app.spec.ts) simulam a resposta HTTP e verificam a integração com carrossel, filtros e pedidos. Consulte os [comandos de verificação](../AGENTS.md).
