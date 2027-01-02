# Identidade visual e layout

A vitrine combina fundos claros, texto marrom e fotos grandes dos serviços. O verde identifica as ações de contato. Use as definições de [styles.css](../src/styles.css) e consulte as referências de [celular](../design/Vitrine_Mobile___Servi_os_e_Pre_os_Diretos.html) e [desktop](../design/Vitrine_Desktop___Servi_os_e_Pre_os_Diretos.html) para comparar a composição.

## Cores

Use as classes do tema do Tailwind para que uma alteração de cor possa ser feita em um só lugar.

| Função | Classe de referência | Cor |
| --- | --- | --- |
| Fundo padrão | `bg-facade-normal` | `#FAF3ED` |
| Cabeçalho e painéis | `bg-facade-card` | `#FFFFFF` |
| Texto principal | `text-espresso` | `#3B2316` |
| Texto secundário | `text-espresso-muted` | `#6B5346` |
| Divisórias | `border-espresso-border` | `#DFD2C7` |
| Destaque do tema Normal | `bg-sage` | `#4A784C` |
| Ação do WhatsApp | `bg-whatsapp` | `#15803D` |

Os temas Normal, Natal, Páscoa, Carnaval, Dia das Mães, Dia das Crianças e Volta às Aulas ficam em `SEASONAL_THEMES` no [catálogo](../src/app/data/catalog.ts). A [agenda](funcionalidades/002-tema-por-data-comemorativa.md) define o fundo, o selo, os textos e a foto de capa. Mantenha os botões de contato reconhecíveis em todos os temas.

## Tipografia

- **Playfair Display** para marca e títulos. O título do carrossel usa 30 px na base, 38 px em `md` e 54 px em `lg`. Os títulos dos serviços usam 22 px.
- **Raleway** para descrições, valores e controles. O corpo usa 14 ou 16 px. Os rótulos usam de 12 a 14 px. Os preços usam 20 px e algarismos tabulares.
- Use ícones do Angular Material. Em botões sem texto visível, forneça um nome acessível que indique a ação.

## Composição responsiva

| Elemento | Comportamento |
| --- | --- |
| Cabeçalho | Exibe a logomarca ou o nome da loja e mantém o contato à direita. No celular usa o subtítulo curto quando preenchido. |
| Rodapé | Mostra o nome e o subtítulo da loja. Endereço e e-mail são opcionais. Em telas estreitas, os contatos aparecem abaixo da identificação. |
| Conteúdo central | Usa `max-w-6xl`, com margens internas `px-4` e `md:px-8`. |
| Carrossel | Ocupa a largura disponível. A altura mínima passa de 290 para 400 e 460 px. |
| Grade de serviços | Usa uma coluna na base, duas em `md` e três em `lg`, sem espaço entre os cartões. |
| Fotos | Usam `object-cover` e gradiente escuro sob o texto branco. Uma falha de imagem exibe um fundo alternativo. |
| Fazer Pedido | Fica fixo no canto inferior direito, com espaço no fim da página para liberar o rodapé. |

## Decoração das campanhas

O [enfeite em SVG](../src/app/components/theme-overlay.ts) fica no alto do carrossel, centralizado no celular e à direita a partir de 768 px. Cada tema tem um símbolo próprio, como o floco de neve do Natal ou o lápis da Volta às Aulas. O tema Normal não exibe enfeites.

A decoração não recebe cliques nem foco e fica oculta dos leitores de tela. O movimento dura quatro segundos. Com redução de movimento, o enfeite permanece estático e a rotação automática das fotos fica desativada. A mudança de preferência vale imediatamente, preservando a foto selecionada e os controles manuais.

## Revisão visual sugerida

- [ ] Conferir a [configuração da marca](funcionalidades/003-configuracoes-gerais.md) com imagem válida e indisponível. A imagem deve preservar a proporção e limitar a altura a 40 px no celular e 48 px a partir de 640 px. Confirmar que o nome e o subtítulo podem quebrar linha sem cobrir o WhatsApp.
- [ ] Comparar a página em 360, 768 e 1280 px de largura. Verificar cortes em títulos, preços e botões.
- [ ] Percorrer cabeçalho, carrossel, filtros e links usando o teclado. Conferir foco visível, nomes acessíveis e seleção ativa.
- [ ] Conferir o gesto de deslizar no celular e verificar se o botão flutuante deixa o conteúdo final acessível.
- [ ] Usar `temaManual` na prévia local, recarregar, conferir a primeira foto e testar a legibilidade sobre fotos claras e escuras.
- [ ] Simular uma foto indisponível e conferir se ainda é possível ler e pedir o serviço.
