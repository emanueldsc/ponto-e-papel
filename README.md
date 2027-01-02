# Ponto & Papel

Vitrine de serviços de impressão, papelaria e bordado eletrônico. O visitante vê o tema da campanha vigente, compara preços e abre uma conversa no WhatsApp com o serviço escolhido.

## Executar localmente

Use npm e Node.js 22.12 ou superior da série 22 para acompanhar o ambiente de publicação. Abra o terminal na raiz do repositório e execute os comandos abaixo.

```sh
npm ci
npm start
```

Acesse [localhost:4200](http://localhost:4200/) ou o endereço indicado pelo Angular. Use `Ctrl+C` para encerrar o servidor. No PowerShell, se a execução de `npm.ps1` estiver bloqueada, use `npm.cmd` no lugar de `npm`.

O catálogo atual funciona com dados locais. A vitrine não exige uma chave do Gemini. Ao compartilhar o projeto, mantenha credenciais e arquivos `.env` privados.

## Configurar a loja

Edite [`public/config/geral.json`](public/config/geral.json) para atualizar a marca, os contatos, as mensagens gerais, o endereço, a seção de serviços e os dados de compartilhamento. Consulte o [guia de configurações gerais](docs/funcionalidades/003-configuracoes-gerais.md) para os campos e exemplos.

Para usar uma logomarca, salve a imagem em [`public/images/`](public/images/) e preencha `logo.imagem` com o caminho relativo, como `"images/logo.png"`. Use `null` para voltar ao nome da loja. Para ocultar o catálogo, defina `secoes.servicos.ativa` como `false`.

O JSON inteiro é público. Inclua somente dados autorizados para divulgação. Confira a prévia com `npm start` e publique uma nova compilação após as alterações.

## Agendar campanhas

Edite [`public/config/temas.json`](public/config/temas.json) e confira o [guia de temas agendados](docs/funcionalidades/002-tema-por-data-comemorativa.md). Os períodos iniciais são sugestões para 2027 no fuso de Fortaleza. Para testar o Natal, use `"temaManual": "natal"` e recarregue a página. Volte para `"temaManual": null` para seguir a agenda.

Publique novamente quando editar o calendário. As campanhas já publicadas começam e terminam automaticamente.

## Guia do projeto

| Arquivo | Para que serve |
| --- | --- |
| [README.md](README.md) | Explica como executar, verificar e navegar pelo projeto. |
| [AGENTS.md](AGENTS.md) | Orienta os agentes de programação sobre como editar e validar alterações. |
| [PROJECT.md](docs/PROJECT.md) | Apresenta o público, a finalidade do site e a jornada do visitante. |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Mostra onde ficam os componentes, os dados e a configuração de publicação. |
| [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Reúne cores, tipografia, layout responsivo e critérios de revisão visual. |
| [BUSINESS_RULES.md](docs/BUSINESS_RULES.md) | Explica como exibir preços e encaminhar pedidos, incluindo o que falta confirmar com a loja. |
| [TASKS.md](docs/TASKS.md) | Separa o que já existe das pendências e sugere como verificar cada entrega. |
| [CHANGELOG.md](docs/CHANGELOG.md) | Registra as mudanças relevantes por data. |
| [START_SESSION.md](prompts/START_SESSION.md) | Fornece um texto para iniciar uma conversa com a IA e definir a tarefa. |
| [END_SESSION.md](prompts/END_SESSION.md) | Fornece um texto para resumir o trabalho e preparar a próxima sessão. |

## Continuar com IA

Para um ajuste pequeno, abra o projeto no Codex e descreva no chat o que deve mudar e como conferir o resultado. Para uma funcionalidade que você quer revisar ou retomar depois, guarde o pedido no repositório.

1. Copie o [modelo de funcionalidade](docs/modelos/funcionalidade.md) para [docs/funcionalidades/](docs/funcionalidades/). Use o próximo número e um nome curto, como `004-busca-de-servicos.md`.
2. Escreva em português o objetivo, um exemplo de uso, o que deve ser preservado e como testar. Inclua um link em [TASKS.md](docs/TASKS.md) para acompanhar a tarefa.
3. No chat, indique o arquivo e a ação desejada. Use os exemplos abaixo com o caminho da sua funcionalidade.

> Revise docs/funcionalidades/001-anuncios-em-markdown.md. Aponte dúvidas e proponha um plano sem editar arquivos.

> Implemente docs/funcionalidades/001-anuncios-em-markdown.md seguindo AGENTS.md. Verifique cada critério de aceite, atualize a documentação e informe o que ficou pendente.

Para preparar um anúncio, copie o [modelo preenchido](docs/modelos/anuncio.md) para [`content/`](content/) e siga o [padrão dos anúncios](docs/BUSINESS_RULES.md#padrão-dos-anúncios). Até a implementação da [funcionalidade 001](docs/funcionalidades/001-anuncios-em-markdown.md), a vitrine lê [catalog.ts](src/app/data/catalog.ts). Editar o Markdown ainda não altera a página.

Em um chat sem acesso ao projeto, copie o texto de início de sessão e anexe os documentos e trechos de código pertinentes. Para ajustes de aparência, inclua uma captura da tela atual e a referência em [design/](design/).

Ao encerrar, use o texto de fim de sessão. Salve no repositório as atualizações revisadas para que o contexto acompanhe o código.

## Verificar e publicar

```sh
npm run lint
npm test -- --watch=false
npm run build
```

O [fluxo do GitHub Pages](.github/workflows/deploy-pages.yml) está configurado para executar após um envio à branch `main` ou por acionamento manual. Para conferir a compilação com o mesmo caminho base, use `npm run build -- --base-href /ponto-e-papel/`. O conteúdo publicado vem de `dist/app/browser/`.

Antes de divulgar a vitrine, confirme o número de atendimento e os dados comerciais listados em [TASKS.md](docs/TASKS.md).
