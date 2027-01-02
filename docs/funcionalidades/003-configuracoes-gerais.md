# 003 — Configurações gerais da vitrine

## Objetivo

Permitir que a loja altere a identidade, os contatos, a seção de serviços e os dados de compartilhamento em [`public/config/geral.json`](../../public/config/geral.json). A vitrine deve trazer esses dados no HTML inicial, inclusive no GitHub Pages.

## Plano de implementação

1. Criar o arquivo e validar a estrutura, os tipos e o formato do WhatsApp. Preservar as informações existentes e deixar vazios os dados ainda não fornecidos.
2. Integrar os dados ao cabeçalho, ao carrossel, aos cartões, ao botão flutuante e ao rodapé. Manter a montagem dos links em [`catalog.ts`](../../src/app/data/catalog.ts).
3. Atualizar título, descrição, autoria e Open Graph na pré-renderização. Preservar o caminho base `/ponto-e-papel/`.
4. Testar o arquivo real e configurações alternativas, conferir o HTML e revisar a apresentação em celular, tablet e desktop.

## Como configurar

Edite o [arquivo geral](../../public/config/geral.json), salve e confira a prévia com `npm start`. A aplicação incorpora os dados ao compilar. Para atualizar o site publicado, gere e publique uma nova versão.

Os campos obrigatórios são `empresa.nome` e `contato.whatsapp`. Use de 8 a 15 dígitos no WhatsApp, sem zero inicial. A validação de formato não confirma que a linha pertence à loja. Em caso de erro, a compilação indica o arquivo e o campo a revisar.

**Todos os campos do JSON são públicos**, mesmo quando o endereço está oculto. Inclua apenas informações autorizadas para divulgação. Para retirar um dado da publicação, remova o valor do arquivo e publique novamente.

| Grupo | Campos e comportamento |
| --- | --- |
| `empresa` | `nome` é obrigatório. É a marca textual e identifica a loja no rodapé. `subtitulo` é opcional. `subtituloCurto` substitui o completo no celular e, se vazio, usa o completo. `autor` é um crédito opcional nos metadados. |
| `logo` | Salve a imagem em [`public/images/`](../../public/images/) e use um caminho como `"images/logo.png"` em `imagem`. A descrição `textoAlternativo` usa o nome da loja quando vazia. Para exibir a marca textual, deixe `imagem` como `null`. |
| `contato` | `whatsapp` é obrigatório. Escreva entre aspas, com código do país, DDD e número, sem sinal de mais, espaços ou pontuação. `email` é opcional e gera um link no rodapé. |
| `endereco` | Use `"exibir": true` para exibir as partes preenchidas no rodapé. Os campos são `logradouro`, `numero`, `complemento`, `bairro`, `cidade`, `estado` e `cep`. Mantenha os números e o CEP como texto. |
| `mensagens` | `cabecalho`, `carrossel` e `botaoFlutuante` definem as mensagens gerais. Deixe o valor como `null` para abrir a conversa sem texto. O rodapé sempre abre sem mensagem. Cada cartão mantém o pedido específico do serviço. |
| `secoes.servicos` | `ativa` começa em `true`. Com `false`, oculta título, subtítulo, filtros e cartões, mantendo os contatos, o carrossel e os avisos comerciais. `titulo` identifica a seção. `subtitulo` é opcional. |
| `seo` | `titulo` e `descricao` personalizam o título da aba e os dados de compartilhamento. Quando vazios, usam a identidade da loja e, no título, o nome da seção ativa. |

Para mostrar apenas a cidade e o estado, ative `endereco.exibir`, preencha esses dois campos e mantenha os demais em `null`. Para testar uma imagem ausente, informe um caminho relativo válido para uma imagem inexistente. O cabeçalho deve voltar ao nome da loja.

## Limites

A seção configurável desta versão é **Serviços e Preços**. Uma nova seção precisa de implementação própria. Os [temas](002-tema-por-data-comemorativa.md) e os [anúncios](001-anuncios-em-markdown.md) continuam independentes. A configuração geral preserva preços, moeda e condições comerciais.

## Critérios de aceite

- [x] Confirmar os dez links atuais do WhatsApp, o destino e os textos, sem enviar mensagens.
- [x] Verificar a marca textual, uma imagem válida e o retorno ao texto se a imagem falhar.
- [x] Omitir campos vazios e exibir endereço parcial apenas com autorização de exibição.
- [x] Personalizar ou ocultar a seção e manter o restante da página utilizável.
- [x] Conferir o título, a descrição, o autor opcional e os metadados Open Graph no HTML pré-renderizado.
- [x] Recusar configuração inválida com erro que identifique o arquivo e o campo.
- [x] Testar a integração com os temas e validar a compilação local para o GitHub Pages.
