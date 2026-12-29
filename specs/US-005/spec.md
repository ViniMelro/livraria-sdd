# US-005 · Menu principal

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Spec**: `specs/US-005/spec.md`
**Backlog**: `specs/backlog.md`

## Problem Statement

O sistema precisa de um menu de console que repete até o usuário sair e liga as quatro operações da livraria. Entradas inválidas não podem encerrar o programa.

## Goals

- [ ] Exibir as opções `1` a `5` e chamar a operação correspondente.
- [ ] Repetir o menu até a opção `5`.
- [ ] Tratar opção inexistente e valor não numérico com mensagem e nova pergunta.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Interface gráfica ou navegador | O enunciado pede sistema de console |
| Atalhos de teclado fora das opções `1` a `5` | Fora do enunciado |
| Troca de stack, ferramentas ou dependências | Stack fixado nos docs 1 e 2; ver ADR-0004 |

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Entrada inválida derrubar o programa | MEN-03, MEN-04 |
| N2 | Menu não reaparecer depois de uma ação | MEN-02 |

## External behavior

None - `readline/promises` é API padrão do Node; nenhum serviço externo.

## Assumptions & Open Questions

None - as cinco opções e a repetição estão fixadas no enunciado.

## Answers

- none - no question was asked.
- Q2 Stack dos documentos: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado" - Out of Scope / ADR-0004.

## User Stories

### P1: Menu operacional ⭐ MVP

**User Story**: Como atendente, quero um menu com as cinco opções para usar todas as funções da livraria.

**Why P1**: É a interface exigida e o ponto de entrada do programa.

**Acceptance Criteria**:

1. **MEN-01** WHEN `main()` é executada THEN o sistema SHALL exibir as opções `1 - Cadastrar livro`, `2 - Realizar venda`, `3 - Listar livros`, `4 - Listar vendas` e `5 - Sair`.
2. **MEN-02** WHEN uma opção válida é escolhida THEN o sistema SHALL chamar o método correspondente e exibir o menu novamente.
3. **MEN-05** WHEN a opção `5` é escolhida THEN o sistema SHALL encerrar o programa.
4. **MEN-06** The system SHALL iniciar o programa com `npm run dev` por meio de `src/main.ts`, que chama `await LivrariaVirtual.main()`.

**Independent Test**: Rodar `npm run dev`, escolher `3`, `4` e depois `5`; o menu reaparece após `3` e `4` e o processo termina após `5`.

### P1: Entrada inválida ⭐ MVP

**User Story**: Como atendente, quero que um número errado ou uma letra não quebrem o programa.

**Why P1**: O enunciado exige tratamento de entrada inválida e isso vale 20% da nota.

**Acceptance Criteria**:

1. **MEN-03** IF a opção do menu não está entre `1` e `5` THEN o sistema SHALL exibir mensagem e pedir a opção novamente.
2. **MEN-04** IF uma letra é informada onde o sistema espera um número THEN o sistema SHALL exibir mensagem e pedir o valor novamente sem encerrar.

**Independent Test**: Rodar `npm run dev`, digitar `9` e depois `x` no menu; ver as mensagens e o menu reaparecer, então digitar `5` para sair.

## Differences from the source

None - nenhuma captura de tela fornecida.

## Sources

- `documents/11 · Desafio Livraria Virtual · Rodada 1 (IA de consulta) (1).docx` - opções do menu, validação e `src/main.ts`.
- `documents/21 · Desafio Livraria Virtual · Rodada 2 (agente + SDD).docx` - formato de spec e tasks.
- `docs/glossario.md`, `specs/backlog.md`, `adr/ADR-0001-separar-regras-do-teclado.md`.
