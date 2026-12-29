# US-004 · Listar vendas

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Spec**: `specs/US-004/spec.md`
**Backlog**: `specs/backlog.md`

## Problem Statement

O atendente precisa conferir as vendas registradas, com número, cliente, livros e valor total.

## Goals

- [ ] Exibir todas as vendas com os dados do UML.
- [ ] Exibir mensagem quando não há vendas.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Filtrar vendas por cliente ou período | Fora do enunciado |
| Persistência entre execuções | Bônus, só após o obrigatório |
| Troca de stack, ferramentas ou dependências | Stack fixado nos docs 1 e 2; ver ADR-0004 |

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Valor da venda sem duas casas decimais | VND-03 |
| N2 | Listagem vazia sem mensagem | VND-02 |

## External behavior

None - sistema de console; nenhuma chamada a serviço externo.

## Assumptions & Open Questions

None - o enunciado fixa os campos a mostrar; a largura da coluna é livre.

## Answers

- none - no question was asked.
- Q2 Stack dos documentos: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado" - Out of Scope / ADR-0004.

## User Stories

### P1: Ver vendas registradas ⭐ MVP

**User Story**: Como atendente, quero ver as vendas para conferir o que foi cobrado de cada cliente.

**Why P1**: É a opção `4` do menu.

**Acceptance Criteria**:

1. **VND-01** WHEN `listarVendas()` é chamado THEN o sistema SHALL exibir número, cliente, livros e valor de cada venda.
2. **VND-03** The system SHALL formatar o valor de cada venda com duas casas decimais.

**Independent Test**: Rodar `npm run dev`, registrar uma venda e escolher `4`; ver número, cliente, os livros e o valor com duas casas.

### P2: Lista vazia

**User Story**: Como atendente, quero uma mensagem clara quando ainda não existem vendas.

**Why P2**: Evita uma tabela em branco sem explicação.

**Acceptance Criteria**:

1. **VND-02** IF `vendas` está vazio THEN o sistema SHALL exibir "Nenhuma venda registrada.".

**Independent Test**: Em um programa recém-iniciado, escolher `4` e ver a mensagem.

## Differences from the source

None - nenhuma captura de tela fornecida.

## Sources

- `documents/11 · Desafio Livraria Virtual · Rodada 1 (IA de consulta) (1).docx` - `listarVendas()` e regras de formatação.
- `documents/21 · Desafio Livraria Virtual · Rodada 2 (agente + SDD).docx` - formato de spec e tasks.
- `docs/glossario.md`, `specs/backlog.md`.
