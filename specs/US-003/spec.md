# US-003 · Listar livros

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Spec**: `specs/US-003/spec.md`
**Backlog**: `specs/backlog.md`

## Problem Statement

O atendente precisa ver os livros cadastrados, separados por tipo ou todos juntos. A venda também usa essas listagens para a escolha do livro.

## Goals

- [ ] Listar impressos e eletrônicos em tabela, usando o `toString()` de cada tipo.
- [ ] Listar todos os livros chamando as duas listagens.
- [ ] Exibir mensagem quando uma lista está vazia.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Ordenação, filtro ou paginação | Fora do enunciado |
| Exportar a listagem para arquivo | Fora do enunciado |
| Troca de stack, ferramentas ou dependências | Stack fixado nos docs 1 e 2; ver ADR-0004 |

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Listagem vazia sem mensagem | LIS-04, LIS-05 |
| N2 | Duplicar a listagem dentro de `realizarVenda()` | LIS-06 |

## External behavior

None - sistema de console; nenhuma chamada a serviço externo.

## Assumptions & Open Questions

None - formato de tabela livre; o enunciado não fixa colunas.

## Answers

- none - no question was asked.
- Q2 Stack dos documentos: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado" - Out of Scope / ADR-0004.

## User Stories

### P1: Listar impressos ⭐ MVP

**User Story**: Como atendente, quero ver os livros impressos cadastrados para escolher um na venda.

**Why P1**: A venda de impressos depende dessa listagem.

**Acceptance Criteria**:

1. **LIS-01** WHEN `listarLivrosImpressos()` é chamado THEN o sistema SHALL exibir cada impresso em uma linha gerada por `toString()`.
2. **LIS-04** IF não há impressos cadastrados THEN o sistema SHALL exibir "Nenhum livro impresso cadastrado.".

**Independent Test**: Rodar `npm run dev`, escolher `3` sem impressos e ver a mensagem; cadastrar um impresso e vê-lo na listagem.

### P1: Listar eletrônicos ⭐ MVP

**User Story**: Como atendente, quero ver os e-books cadastrados para escolher um na venda.

**Why P1**: A venda de eletrônicos depende dessa listagem.

**Acceptance Criteria**:

1. **LIS-02** WHEN `listarLivrosEletronicos()` é chamado THEN o sistema SHALL exibir cada eletrônico em uma linha gerada por `toString()`.
2. **LIS-05** IF não há eletrônicos cadastrados THEN o sistema SHALL exibir "Nenhum livro eletrônico cadastrado.".

**Independent Test**: Rodar `npm run dev`, escolher `3` sem eletrônicos e ver a mensagem; cadastrar um e-book e vê-lo na listagem.

### P1: Listar todos ⭐ MVP

**User Story**: Como atendente, quero ver todos os livros de uma vez para conferir o catálogo.

**Why P1**: É a opção `3` do menu.

**Acceptance Criteria**:

1. **LIS-03** WHEN `listarLivros()` é chamado THEN o sistema SHALL chamar `listarLivrosImpressos()` e `listarLivrosEletronicos()`.

**Independent Test**: Rodar `npm run dev`, cadastrar um livro de cada tipo e ver os dois na opção `3`.

### P2: Reuso na venda

**User Story**: Como sistema, quero reaproveitar as listagens na venda para não manter duas versões da mesma saída.

**Why P2**: Código duplicado é corrigido em um lugar e esquecido no outro.

**Acceptance Criteria**:

1. **LIS-06** WHEN `realizarVenda()` pede a escolha de um livro THEN o sistema SHALL chamar `listarLivrosImpressos()` ou `listarLivrosEletronicos()` em vez de reimplementar a listagem.

**Independent Test**: Durante uma venda, a lista de opções mostrada é a mesma da opção `3`.

## Differences from the source

None - nenhuma captura de tela fornecida.

## Sources

- `documents/11 · Desafio Livraria Virtual · Rodada 1 (IA de consulta) (1).docx` - métodos de listagem e mensagens para listas vazias.
- `documents/21 · Desafio Livraria Virtual · Rodada 2 (agente + SDD).docx` - formato de spec e tasks.
- `docs/glossario.md`, `specs/backlog.md`.
