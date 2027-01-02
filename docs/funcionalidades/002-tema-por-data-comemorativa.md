# 002 — Temas por data comemorativa

## Objetivo

A loja agenda campanhas em [`public/config/temas.json`](../../public/config/temas.json). A vitrine escolhe o tema pela data da loja, sem banco de dados nem seletor para o visitante. O cabeçalho mantém a marca e o contato pelo WhatsApp.

## Como configurar

Para agendar uma campanha, adicione um objeto à lista `campanhas`. Separe objetos com vírgulas. O exemplo abaixo mostra um arquivo completo com uma única campanha.

```json
{
  "temaPadrao": "normal",
  "fusoHorario": "America/Fortaleza",
  "temaManual": null,
  "efeitos": true,
  "campanhas": [
    {
      "tema": "natal",
      "inicio": "2027-12-01",
      "fim": "2027-12-25",
      "ativo": true,
      "prioridade": 10
    }
  ]
}
```

| Campo | Como usar |
| --- | --- |
| `temaPadrao` | Tema fora das campanhas. Mantenha `"normal"` para a apresentação habitual. |
| `fusoHorario` | Fuso da loja usado para converter o horário do dispositivo em uma data local. |
| `temaManual` | Use uma chave de tema para substituir a agenda, inclusive `"normal"` para suspender todas as campanhas. Restaure `null` para voltar ao calendário. |
| `efeitos` | Use `false` para ocultar os enfeites sem perder as cores, fotos e textos. |
| `tema` | Uma das chaves do [catálogo](../../src/app/data/catalog.ts). |
| `inicio` e `fim` | Datas reais no formato `AAAA-MM-DD`. Ambos os dias são incluídos. Use a mesma data para uma campanha de um dia. |
| `ativo` | Use `false` para desativar apenas essa entrada. |
| `prioridade` | Número inteiro. Vence o maior valor. Em empate, vale a primeira entrada na lista. |

As chaves disponíveis são `normal`, `aulas`, `carnaval`, `pascoa`, `maes`, `criancas` e `natal`. O arquivo inicial traz períodos sugeridos para 2027. Revise as datas com a loja e cadastre novos períodos para os anos seguintes. Não há repetição anual automática.

Para visualizar uma campanha, defina `temaManual` na cópia local, execute `npm start` e recarregue a página. Restaure `null` antes de publicar se quiser manter o agendamento. A publicação de uma alteração no JSON exige nova compilação e envio do site. As trocas já agendadas ocorrem sem republicar.

## Comportamento e limites

- O HTML pré-renderizado inicia em Normal. O navegador carrega o calendário uma vez por abertura da página. A troca depende do relógio do dispositivo e do fuso configurado.
- A vitrine reavalia a data no início de cada minuto enquanto a aba está visível e ao retornar à aba. Para buscar um calendário recém-publicado, recarregue a página.
- O tema manual válido prevalece sobre as campanhas. No calendário inicial, Carnaval tem prioridade 20 e prevalece sobre Volta às Aulas, com prioridade 10, de 1 a 5 de fevereiro de 2027.
- Um arquivo ausente, ilegível, com configuração geral inválida ou sem resposta em oito segundos mantém o tema Normal. Uma campanha malformada, com tema desconhecido ou intervalo invertido é ignorada sem afetar as demais.
- Cada tema aplica a paleta, o selo, os textos e a foto de capa do [catálogo](../../src/app/data/catalog.ts). Os [enfeites](../../src/app/components/theme-overlay.ts) ficam restritos ao carrossel e respeitam a redução de movimento. Os [preços e as condições comerciais](../BUSINESS_RULES.md) são independentes da campanha.

## Critérios de aceite

- [x] Exibir Normal se o calendário falhar ou se não houver campanha nem substituição e o padrão for Normal.
- [x] Respeitar o fuso, o primeiro e o último dia, a prioridade, o desempate, a desativação e a escolha manual.
- [x] Trocar de tema à meia-noite ou na volta à aba, sem recarregar a página nem perder o filtro ativo.
- [x] Manter marca e contato no cabeçalho, sem seletor de temas.
- [x] Voltar à primeira foto ao mudar o tema e exibir quatro fotos distintas.
- [x] Permitir desligar os enfeites e preservar os preços e links de pedido.
- [x] Ao ativar a redução de movimento no dispositivo com a página aberta, parar a rotação na foto atual e manter a navegação manual. Ao desativar a preferência, retomar a rotação após 4,5 segundos.
- [x] Conferir a apresentação em 360, 768 e 1280 px e compilar localmente com a base `/ponto-e-papel/`.
