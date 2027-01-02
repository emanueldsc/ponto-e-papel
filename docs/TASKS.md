# Acompanhamento de tarefas

Use esta lista para retomar o trabalho. Marque uma tarefa como concluída quando o resultado puder ser verificado. As pendências são sugestões de prioridade para a próxima sessão.

## Implementado no repositório

- [x] Configurar o WhatsApp informado pela loja e conferir os dez links da vitrine sem enviar mensagens.
- [x] Atualizar o preço das fotos por folha A4 e separar as tarifas de impressão comum em preto e branco e colorida, em papel branco ou rústico.
- [x] Aplicar ao [Livreto](../content/livreto.md) as tarifas por página da impressão comum e informar o limite de 20 folhas (80 páginas).
- [x] Centralizar a marca, os contatos, a seção de serviços e os metadados nas [configurações gerais](funcionalidades/003-configuracoes-gerais.md).
- [x] Configurar Angular, Tailwind CSS, Angular Material e ESLint.
- [x] Exibir a marca e o contato no cabeçalho e aplicar os [temas agendados](funcionalidades/002-tema-por-data-comemorativa.md) no carrossel e na página.
- [x] Exibir seis serviços com filtros de impressão e bordado.
- [x] Gerar links gerais e específicos de WhatsApp.
- [x] Configurar o fluxo de publicação no GitHub Pages.
- [x] Documentar o projeto e preparar os textos de início e fim de sessão.
- [x] Preparar [modelos e instruções para especificar funcionalidades com IA](../README.md#continuar-com-ia).
- [x] Preencher os seis [anúncios em Markdown](../content/) com os dados do catálogo atual.
- [x] Definir o [padrão dos anúncios](BUSINESS_RULES.md#padrão-dos-anúncios) e conferir os campos dos seis arquivos e do [modelo](modelos/anuncio.md) com o catálogo.

## Funcionalidades propostas

- [ ] [001 — Um arquivo Markdown por anúncio](funcionalidades/001-anuncios-em-markdown.md). Integrar os arquivos de `content/` à vitrine e validar a inclusão de um serviço sem editar TypeScript.

## Próxima etapa sugerida

- [ ] Revisar os períodos sugeridos para 2027 no [calendário](../public/config/temas.json) antes de publicar.

- [ ] **Validar o restante do catálogo.** Conferir preços e unidades de cartões e bordados, prazos, pagamento e formas de entrega com a loja. Ver [regras comerciais](BUSINESS_RULES.md).

## Qualidade e publicação

- [ ] Executar a [revisão visual](DESIGN_SYSTEM.md) em celular e desktop. Registrar larguras testadas e eventuais problemas de teclado, contraste e rolagem.
- [x] Testar datas de campanha, mudança de tema, retorno à primeira foto e preservação do filtro e dos links de pedido.
- [ ] Conferir o botão flutuante em 768 px. Em algumas posições de rolagem ele se sobrepõe à descrição do cartão da direita.
- [ ] Avaliar as seis imagens duplicadas em `src/assets/images/` e `public/images/`. Verificar referências antes de consolidar as cópias e conferir as imagens na versão compilada.
- [ ] Revisar título, descrição e prévia de compartilhamento em [geral.json](../public/config/geral.json) com os dados comerciais confirmados.
- [ ] Validar uma publicação do GitHub Pages. Conferir o resultado do workflow e abrir a URL publicada para testar recarregamento, imagens e links de contato.

## Última verificação local

Em 02/01/2027, o lint e os 35 testes passaram. Os seis cartões compilados conferem com os anúncios em Markdown, inclusive as tarifas por página da Impressão Comum e do Livreto e o limite de 20 folhas (80 páginas) por livreto. Foram conferidos os dez links de WhatsApp no HTML e a apresentação em 360, 768 e 1280 px. Em cópias temporárias, foram testados logo válido e ausente, endereço parcial, autoria, seção oculta e rejeição de telefone inválido. A compilação local com a base `/ponto-e-papel/` pré-renderizou uma rota. A revisão no Chrome incluiu os sete temas em 360 px, Dia das Mães em 768 px e Normal e Natal em 1280 px. A revisão completa de teclado e gestos e a validação do site publicado continuam pendentes.
