# US-002 · Realizar venda

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Spec**: `specs/US-002/spec.md`
**Backlog**: `specs/backlog.md`

## Problem Statement

Um cliente pode comprar vários livros de uma vez, misturando impressos e eletrônicos. A venda precisa de número sequencial, valor com frete e baixa de estoque dos impressos.

## Goals

- [ ] Registrar vendas com um ou mais livros, numeradas a partir de 1.
- [ ] Somar preços e o frete só dos impressos.
- [ ] Decrementar o estoque de cada impresso vendido e respeitar `MAX_VENDAS = 50`.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Cancelamento ou estorno de venda | Fora do enunciado |
| Bloqueio de venda por estoque zero | Decisão registrada em `specs/US-001/spec.md` |
| Persistência das vendas em banco | Bônus, só após o obrigatório |
| Troca de stack, ferramentas ou dependências | Stack fixado nos docs 1 e 2; ver ADR-0004 |

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Valor da venda sem o frete dos impressos | VEN-02 |
| N2 | Estoque do impresso não decrementado | VEN-05 |
| N3 | Duas vendas com o mesmo número | VEN-01 |
| N4 | Registrar venda acima de 50 | VEN-06 |

## External behavior

None - sistema de console; nenhuma chamada a serviço externo.

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Cálculo do frete na venda | `getFrete()` polimórfico: `0` em `Livro` e `Eletronico`, valor do frete em `Impresso` | Evita `instanceof` em `Venda`; registrado em ADR-0003 | y - Q1 |

**Open questions:** none - all resolved or logged above.

## Answers

- Q1 Escolhas deixadas em aberto pelo enunciado: "Continue seguindo as informações do doc 21 · Desafio Livraria Virtual · Rodada 2 (agente + SDD)" - critérios CAD-08, CAD-09, CAD-10, VEN-02; ADR-0002, ADR-0003.
- Q2 Stack dos documentos: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado" - Out of Scope / ADR-0004.

## User Stories

### P1: Registrar venda com frete ⭐ MVP

**User Story**: Como atendente, quero registrar a compra de um cliente para saber o valor cobrado e baixar o estoque.

**Why P1**: É a operação central da livraria.

**Acceptance Criteria**:

1. **VEN-01** WHEN uma venda é criada THEN o sistema SHALL atribuir `numero` sequencial a partir de 1 usando o contador `static numVendas`.
2. **VEN-02** The system SHALL calcular `valor` somando `getPreco() + getFrete()` de cada livro, com `getFrete()` igual a `0` para eletrônicos.
3. **VEN-05** WHEN a venda inclui um impresso THEN o sistema SHALL chamar `atualizarEstoque()` desse impresso.
4. **VEN-08** WHEN a venda é concluída THEN o sistema SHALL exibir confirmação com número, cliente e valor com duas casas decimais.

**Independent Test**: Rodar `npm run dev`, cadastrar um impresso de R$ 30 com frete R$ 10 e um eletrônico de R$ 20, vender os dois e ver valor R$ 60,00 e estoque do impresso reduzido em 1.

### P1: Escolher os livros da venda ⭐ MVP

**User Story**: Como atendente, quero escolher vários livros pelo índice da listagem para montar uma venda mista.

**Why P1**: Uma venda com um livro já funciona, mas o enunciado exige um ou mais.

**Acceptance Criteria**:

1. **VEN-03** WHEN `addLivro(l, index)` é chamado THEN o sistema SHALL colocar `l` na posição `index` de `livros`.
2. **VEN-04** IF o índice escolhido não corresponde a um livro da listagem THEN o sistema SHALL exibir mensagem e pedir outro índice sem registrar a venda.
3. **VEN-07** WHEN `listarLivros()` de uma venda é chamado THEN o sistema SHALL usar o `toString()` de cada livro.
4. **VEN-09** The system SHALL aceitar um ou mais livros na mesma venda, misturando `Impresso` e `Eletronico`.

**Independent Test**: Rodar `npm run dev`, escolher dois índices válidos de tipos diferentes e ver os dois livros na confirmação da venda.

### P2: Limite de vendas

**User Story**: Como sistema, quero impedir vendas acima do limite para manter o cadastro controlado.

**Why P2**: A regra existe no diagrama, mas não bloqueia o caminho feliz.

**Acceptance Criteria**:

1. **VEN-06** IF `vendas` contém 50 itens THEN o sistema SHALL exibir mensagem de limite e não registrar outra venda.

**Independent Test**: Com 50 vendas em memória, tentar uma nova venda e ver a mensagem sem nova entrada na listagem.

## Differences from the source

None - nenhuma captura de tela fornecida.

## Sources

- `documents/11 · Desafio Livraria Virtual · Rodada 1 (IA de consulta) (1).docx` - UML de `Venda`, frete, estoque, numeração, `MAX_VENDAS`.
- `documents/21 · Desafio Livraria Virtual · Rodada 2 (agente + SDD).docx` - formato de spec e tasks.
- `docs/glossario.md`, `specs/US-003/spec.md` (LIS-06), `adr/ADR-0003-calculo-do-frete.md`.
