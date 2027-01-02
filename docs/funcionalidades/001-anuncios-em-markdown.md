# 001 — Um arquivo Markdown por anúncio

## Objetivo

Quero criar, editar, ordenar e retirar anúncios de **Serviços e Preços** usando apenas os arquivos Markdown da pasta [`content/`](../../content/), na raiz do projeto. Cada arquivo `content/*.md` deve gerar um cartão na vitrine. A inclusão de um anúncio em uma categoria existente deve dispensar alterações no código ou em uma lista de cadastro.

## Como escrever um anúncio

1. Para criar um anúncio, copie o [modelo preenchido](../modelos/anuncio.md) para `content/` e escolha um nome de arquivo e uma posição únicos. Para editar um serviço, abra o arquivo correspondente, como [`content/livreto.md`](../../content/livreto.md).
2. Siga o [padrão dos anúncios](../BUSINESS_RULES.md#padrão-dos-anúncios) para preencher o cabeçalho YAML e a descrição. O nome do arquivo sem a extensão identifica o serviço. Para mudar o título sem alterar esse identificador, edite apenas `titulo`.
3. Para reordenar os cartões, ajuste `ordem`. Para retirar um anúncio, mova o arquivo para fora de `content/`.
4. Após a integração com o Angular, inicie ou reinicie a prévia com `npm start`. Confira o resultado em **Todos** e na categoria escolhida.

## Migração dos anúncios atuais

Os seis arquivos abaixo já contêm os dados dos anúncios, na ordem de `SERVICES` em [`catalog.ts`](../../src/app/data/catalog.ts). A vitrine ainda usa a lista em TypeScript. Ao implementar a leitura do Markdown, aproveitar esses arquivos e preservar eventuais edições da loja.

```text
content/
├── impressao-foto.md
├── impressao-documento.md
├── livreto.md
├── cartao-visita.md
├── bordado-nomes.md
└── patch-termocolante.md
```

Após a migração, os arquivos em `content/` serão a única fonte editável dos anúncios. Manter `SERVICES` como ponto de acesso da aplicação e centralizar os temas e a geração de links em `catalog.ts`. Preservar o número de atendimento e a visibilidade da seção definidos nas [configurações gerais](003-configuracoes-gerais.md).

## Leitura e validação

- Ao executar `npm start` ou `npm run build`, ler apenas os arquivos `.md` diretamente em `content/`. Ignorar subpastas, arquivos de outras extensões e o modelo em `docs/`.
- Validar o cabeçalho e a descrição antes de montar a grade. Rejeitar arquivos vazios, YAML inválido, campos obrigatórios ausentes ou vazios, descrições em branco, categorias desconhecidas e posições inválidas ou repetidas.
- Em caso de erro, interromper a geração e indicar o caminho do arquivo e a causa. Para posições repetidas, identificar os dois arquivos.
- Ordenar os cartões por `ordem` crescente. Incluir os anúncios na página pré-renderizada para o GitHub Pages com a base `/ponto-e-papel/`.
- Preservar a apresentação da grade, os filtros, as [regras comerciais](../BUSINESS_RULES.md) e o comportamento de **Pedir**. A criação de páginas individuais de serviço fica fora do escopo.

## Critérios de aceite

- [ ] Comparar os seis cartões com o catálogo original. Conferir identificadores, ordem, títulos, descrições, imagens, textos alternativos, ícones, preços, unidades e mensagens.
- [ ] Criar um sétimo anúncio temporário em `content/` sem editar TypeScript. Verificar **Todos (7)**, o filtro da categoria e o link de **Pedir** sem enviar mensagem.
- [ ] Editar o título, a descrição e a posição do anúncio temporário. Reiniciar a prévia e conferir as alterações. Mover o arquivo para fora da pasta e verificar **Todos (6)**.
- [ ] Cobrir a leitura, os filtros e os erros de validação com testes automatizados. Conferir que cada erro identifica o arquivo e o problema.
- [ ] Executar as [verificações do projeto](../../AGENTS.md) e conferir os cartões no HTML pré-renderizado com a base `/ponto-e-papel/`.
- [ ] Conferir preço inicial e cobrança por folha A4, página, peça e pacote. Em [Impressão Comum](../../content/impressao-documento.md) e [Livreto](../../content/livreto.md), ler também `precosAdicionais`. Exibir a unidade uma vez por tarifa, manter um só botão de pedido por cartão e preservar a quantidade dos pacotes.
- [ ] Atualizar o [README](../../README.md), a [arquitetura](../ARCHITECTURE.md) e as [regras comerciais](../BUSINESS_RULES.md) quando a vitrine passar a ler os arquivos Markdown.
