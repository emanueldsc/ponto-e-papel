# Catálogo e atendimento

A vitrine usa os dados de [`catalog.ts`](../src/app/data/catalog.ts). Os arquivos em [`content/`](../content/) seguem o padrão abaixo e passarão a alimentar a página quando a [funcionalidade 001](funcionalidades/001-anuncios-em-markdown.md) for implementada. Confirme os valores e as condições com a loja antes da divulgação.

## Serviços e preços

### Padrão dos anúncios

Copie o [modelo de anúncio](modelos/anuncio.md) para `content/`, na raiz do projeto. Cada arquivo `.md` representa um serviço. O nome sem a extensão é o identificador único. Use letras minúsculas sem acentos, números e hífens, como em [`impressao-foto.md`](../content/impressao-foto.md).

Escreva os atributos entre duas linhas `---` no início do arquivo (YAML front matter). Use um campo por linha, com os nomes da tabela. Escreva os textos entre aspas duplas e o número de ordem sem aspas. Preencha os nove campos obrigatórios e inclua `unidade` quando o rótulo não explicar a cobrança.

| Atributo | Obrigatório | Como preencher |
| --- | --- | --- |
| `ordem` | Sim | Inteiro positivo, sem repetir a posição de outro anúncio. A vitrine segue a ordem crescente. |
| `titulo` | Sim | Nome do serviço exibido no cartão. |
| `categoria` | Sim | `"impressao"` ou `"bordado"`. O filtro **Todos** é automático. |
| `rotuloPreco` | Sim | Texto acima do valor. Use `"A partir de"` para preços iniciais. |
| `preco` | Sim | Valor em reais com símbolo, espaço, vírgula e duas casas decimais, como `"R$ 5,00"`. |
| `precosAdicionais` | Não | Lista de outras tarifas do mesmo serviço. Cada entrada tem `rotuloPreco` próprio e `preco`. Todas usam a mesma unidade. |
| `unidade` | Condicional | Unidade após o valor, como `"/un."` ou `"/pág."`. Omita a linha quando o rótulo já indicar a cobrança. |
| `imagem` | Sim | Caminho relativo a [`public/`](../public/), começando por `images/`, sem barra inicial. |
| `textoAlternativo` | Sim | Descrição do que aparece na foto do serviço. |
| `icone` | Sim | Nome do ícone do Angular Material usado se a imagem falhar. |
| `mensagem` | Sim | Texto de pedido específico para o serviço, sem URL nem número de atendimento. |

Após a segunda linha `---`, deixe uma linha em branco e escreva a **descrição obrigatória** em um parágrafo curto de texto simples. O nome do arquivo e o corpo fornecem o identificador e a descrição. Evite repetir esses dados no cabeçalho.

### Regras de apresentação

- Mostre o rótulo, o valor e a unidade juntos e legíveis no celular. Mantenha a unidade fora de `preco`.
- Em [Impressão de Foto](../content/impressao-foto.md), o valor é fixo por folha A4. O rótulo já informa a unidade.
- Em [Impressão Comum](../content/impressao-documento.md), as tarifas por página são as mesmas para papel branco e papel rústico. Exiba o preço de preto e branco e o de impressão colorida separadamente, cada um com seu rótulo e unidade.
- Em [Livreto](../content/livreto.md), use as mesmas tarifas por página da Impressão Comum para preto e branco e para impressão colorida. Informe o limite de 20 folhas (80 páginas) por livreto.
- Em [Bordado de Nomes](../content/bordado-nomes.md), `"Por peça"` já informa a unidade. Para pacotes, declare a quantidade no rótulo, como `"Pacote 100 un."` em [Cartão de Visita](../content/cartao-visita.md).
- O catálogo atual usa reais (BRL) e vírgula decimal. Se houver configuração de moeda no futuro, a apresentação deverá seguir o separador definido para a moeda configurada.

### Regras comerciais

- Alterações de preços exigem autorização do responsável.
- A [campanha sazonal](funcionalidades/002-tema-por-data-comemorativa.md) altera apenas a apresentação. O agendamento e a troca manual pela loja preservam os serviços, os preços e as mensagens de pedido, sem conceder descontos.
- A IA deve preservar as condições comerciais informadas pela loja e sinalizar dúvidas antes de acrescentar novas condições.

## Pedidos pelo WhatsApp

O campo `mensagem` do anúncio corresponde a `whatsappText` no catálogo. **Pedir** usa esse texto específico. Os atalhos do cabeçalho, do carrossel e do botão flutuante usam mensagens gerais. O rodapé abre o contato sem texto predefinido.

Edite `contato.whatsapp` em [`public/config/geral.json`](../public/config/geral.json). Use uma string com o código do país, DDD e telefone. A validação aceita de 8 a 15 dígitos, sem zero inicial. O catálogo usa esse número em `buildWhatsappUrl`. Confirme a titularidade com a loja, pois a validação verifica apenas o formato. Confira o destino e o texto decodificado dos links sem enviar mensagens reais.

As [configurações gerais](funcionalidades/003-configuracoes-gerais.md) também controlam as mensagens dos atalhos, o e-mail e o endereço. Desativar a exibição do endereço ou da grade de serviços preserva os dados nos arquivos públicos. Use somente informações comerciais autorizadas.

Abrir o link inicia o contato. A confirmação do pedido, o envio de arquivos e o acerto de detalhes acontecem na conversa com a loja.

## Condições que aparecem na página

Os avisos de `INFO_HIGHLIGHTS` mencionam documentos no mesmo dia, Pix ou cartão, pagamento na retirada e a possibilidade de combinar retirada ou envio pelo WhatsApp. Confirme os horários, a abrangência e as condições antes de ampliar essas promessas. O site não calcula frete nem cobra pagamentos.

Registre confirmações e mudanças relevantes em [TASKS.md](TASKS.md) e [CHANGELOG.md](CHANGELOG.md).
