# Tasks · US-003

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Slice gate**: `npm test -- src/LivrariaVirtual.test.ts`
**Run all**: `npm test -- --reporter=verbose`
**Build**: `npx tsc --noEmit; npm test`

## Slices

- [x] **S1** Listagens por tipo e mensagens de vazio - LIS-01, LIS-02, LIS-04, LIS-05
  Onde: `src/LivrariaVirtual.ts`, `src/LivrariaVirtual.test.ts`
- [x] **S2** `listarLivros()` composta - LIS-03
  Onde: `src/LivrariaVirtual.ts`, `src/LivrariaVirtual.test.ts`
- [x] **S3** Reuso das listagens na venda - LIS-06
  Onde: `src/LivrariaVirtual.ts`, `src/LivrariaVirtual.test.ts`

## Handoff

**Settled mid-build:** S1 e S3 foram entregues junto com US-002 S2 (`realizarVenda()` já chamava `listarLivrosImpressos()`/`listarLivrosEletronicos()`); US-003 acrescenta `listarLivros()` por composição e testes de LIS-03. LIS-06 foi conferido por smoke test comparando a saída da venda com a da opção 3.
**Dispatched:** none
**Walked:** none

Não executar S3 em paralelo com US-002 S2: os dois slices alteram `src/LivrariaVirtual.ts`.
