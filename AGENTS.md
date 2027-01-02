# Ponto & Papel

Ajude a manter uma vitrine de impressão, papelaria e bordado eletrônico. A pessoa consulta preços e inicia o pedido pelo WhatsApp. Responda em português brasileiro.

## Antes de editar

1. Identifique a tarefa atual e confira as alterações locais com `git status --short`. Preserve o trabalho em andamento.
2. Leia o [escopo](docs/PROJECT.md), a [arquitetura](docs/ARCHITECTURE.md), os [padrões visuais](docs/DESIGN_SYSTEM.md), as [regras comerciais](docs/BUSINESS_RULES.md) e as [pendências](docs/TASKS.md).
3. Confira os arquivos envolvidos. Use o código para verificar o comportamento atual e o pedido do usuário para definir o que mudar. Trate as sugestões em `TASKS.md` como opções para planejamento.

## Durante a implementação

- Siga os padrões do Angular 21 e do TypeScript existentes. Reutilize componentes, prefira `OnPush` e use Signals para estado local e valores derivados quando fizer sentido.
- Mantenha serviços, temas e links de contato centralizados em [catalog.ts](src/app/data/catalog.ts). Só altere preços, número de atendimento e condições comerciais mediante solicitação.
- Comece pelo celular. Preserve os estilos do Tailwind CSS 4, os ícones do Angular Material, o contraste, o foco por teclado e os textos alternativos.
- Use caminhos relativos para as imagens em `public/images/`. Mantenha a pré-renderização e a publicação no subdiretório `/ponto-e-papel/`.
- Evite duplicar lógica e adicionar dependências sem necessidade. Mantenha credenciais e arquivos `.env` locais fora do código, dos registros e dos anexos.

## Verificação e entrega

Use os comandos na raiz do projeto. O fluxo de publicação usa Node.js 22 e npm.

| Objetivo | Comando |
| --- | --- |
| Instalar as dependências a partir do arquivo de versões | `npm ci` |
| Executar localmente | `npm start` |
| Verificar o código | `npm run lint` |
| Executar os testes uma vez | `npm test -- --watch=false` |
| Compilar | `npm run build` |
| Reproduzir a compilação do GitHub Pages | `npm run build -- --base-href /ponto-e-papel/` |

- Para mudanças de código, execute lint, testes e compilação. Para mudanças visuais, confira celular e desktop conforme o guia visual. Em mudanças apenas de documentação, confira links, caminhos e comandos citados.
- Atualize [TASKS.md](docs/TASKS.md) quando o estado das tarefas mudar. Registre mudanças relevantes no [CHANGELOG.md](docs/CHANGELOG.md) e revise os guias afetados.
- Informe o que mudou, os arquivos envolvidos, os resultados das verificações e o que ficou pendente. Diferencie compilação local de publicação confirmada.
