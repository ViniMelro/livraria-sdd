# US-001 · Cadastrar livro

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Spec**: `specs/US-001/spec.md`
**Backlog**: `specs/backlog.md`

## Problem Statement

A livraria precisa cadastrar livros impressos, eletrônicos ou ambos. Os dados comuns ficam em `Livro`; cada tipo acrescenta os seus. O cadastro respeita os limites do enunciado.

## Goals

- [ ] Criar `Impresso` e `Eletronico` com os atributos e métodos exatos do UML.
- [ ] Respeitar `MAX_IMPRESSOS = 10` e `MAX_ELETRONICOS = 20`.
- [ ] Cadastrar "ambos" sem pedir duas vezes os dados comuns.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Editar ou excluir um livro cadastrado | Fora do enunciado |
| Persistência em banco de dados | Bônus, só após o obrigatório |
| Bloqueio de venda por estoque zero | O enunciado só exige decrementar o estoque a cada venda |
| Troca de stack, ferramentas ou dependências | Stack fixado nos docs 1 e 2; ver ADR-0004 |

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Cadastrar acima de 10 impressos | CAD-04 |
| N2 | Cadastrar acima de 20 eletrônicos | CAD-07 |
| N3 | Criar "ambos" com dados comuns divergentes | CAD-09 |
| N4 | Criar cadastro parcial quando um dos tipos não cabe | CAD-10 |

## External behavior

None - sistema de console; nenhuma chamada a serviço externo.

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| "Ambos" com um dos arrays cheios | Não cadastrar nada; avisar antes de pedir os dados | Recomendação do material da rodada 1, registrada em ADR-0002 | y - Q1 |

**Open questions:** none - all resolved or logged above.

## Answers

- Q1 Escolhas deixadas em aberto pelo enunciado: "Continue seguindo as informações do doc 21 · Desafio Livraria Virtual · Rodada 2 (agente + SDD)" - critérios CAD-08, CAD-09, CAD-10, VEN-02; ADR-0002, ADR-0003.
- Q2 Stack dos documentos: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado" - Out of Scope / ADR-0004.

## User Stories

### P1: Cadastrar impresso ⭐ MVP

**User Story**: Como atendente, quero cadastrar um livro impresso para vendê-lo com frete e estoque.

**Why P1**: Sem o livro cadastrado não existe venda.

**Acceptance Criteria**:

1. **CAD-01** WHEN o atendente informa título, autores, editora, preço, frete e estoque THEN o sistema SHALL criar um `Impresso` com esses valores.
2. **CAD-02** The system SHALL manter `titulo`, `autores`, `editora` e `preco` em `Livro` e expor getters e setters como métodos `getTitulo()`, `getAutores()`, `getEditora()`, `getPreco()` e `setPreco()`.
3. **CAD-03** WHEN `toString()` é chamado em um `Impresso` THEN o sistema SHALL incluir título, autores, editora, preço com duas casas, frete e estoque.
4. **CAD-04** IF `impressos` contém 10 itens THEN o sistema SHALL exibir mensagem de limite e não adicionar outro impresso.
5. **CAD-11** WHEN o cadastro termina THEN o sistema SHALL exibir confirmação com o título do livro.

**Independent Test**: Rodar `npm run dev`, escolher `1` e `1`, informar os dados e ver a confirmação; listar o livro na opção `3`.

### P1: Cadastrar eletrônico ⭐ MVP

**User Story**: Como atendente, quero cadastrar um e-book para vendê-lo sem frete.

**Why P1**: É o segundo tipo de item do enunciado.

**Acceptance Criteria**:

1. **CAD-05** WHEN o atendente informa título, autores, editora, preço e tamanho THEN o sistema SHALL criar um `Eletronico` com esses valores.
2. **CAD-06** WHEN `toString()` é chamado em um `Eletronico` THEN o sistema SHALL incluir título, autores, editora, preço com duas casas e tamanho em KB.
3. **CAD-07** IF `eletronicos` contém 20 itens THEN o sistema SHALL exibir mensagem de limite e não adicionar outro eletrônico.

**Independent Test**: Rodar `npm run dev`, escolher `1` e `2`, informar os dados e ver o livro na listagem da opção `3`.

### P2: Cadastrar ambos

**User Story**: Como atendente, quero cadastrar os dois formatos de uma mesma obra com uma só digitação dos dados comuns.

**Why P2**: Evita divergência entre a versão impressa e a versão digital.

**Acceptance Criteria**:

1. **CAD-08** WHEN o atendente escolhe "ambos" THEN o sistema SHALL pedir título, autores, editora e preço uma única vez.
2. **CAD-09** WHEN "ambos" é escolhido e há espaço nos dois arrays THEN o sistema SHALL criar um `Impresso` e um `Eletronico` com os mesmos `titulo`, `autores`, `editora` e `preco`.
3. **CAD-10** IF "ambos" é escolhido e pelo menos um array está cheio THEN o sistema SHALL avisar qual limite foi atingido e não pedir dados nem criar objetos.

**Independent Test**: Rodar `npm run dev`, escolher `1` e `3`, informar os dados comuns, frete, estoque e tamanho; ver os dois livros na opção `3` com dados comuns idênticos.

## Differences from the source

None - nenhuma captura de tela fornecida.

## Sources

- `documents/11 · Desafio Livraria Virtual · Rodada 1 (IA de consulta) (1).docx` - diagrama UML, limites e regras de cadastro.
- `documents/21 · Desafio Livraria Virtual · Rodada 2 (agente + SDD).docx` - etapas do SDD e formato de backlog/spec/tasks.
- `docs/glossario.md`, `specs/backlog.md`, `adr/ADR-0002-ambos-sem-espaco.md`.
