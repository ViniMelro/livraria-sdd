# Tasks · US-005

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Slice gate**: `npm test -- src/entrada.test.ts`
**Run all**: `npm test -- --reporter=verbose`
**Build**: `npx tsc --noEmit; npm test`

## Slices

- [x] **S1** Menu mínimo funcionando de ponta a ponta - MEN-01, MEN-02, MEN-05, MEN-06
  Onde: `src/LivrariaVirtual.ts`, `src/main.ts`
- [x] **S2** Validação de opção e de números - MEN-03, MEN-04
  Onde: `src/entrada.ts`, `src/entrada.test.ts`, `src/LivrariaVirtual.ts`

## Checks

**C1** - O menu exibido por `npm run dev` tem as cinco opções e reaparece após cada ação (MEN-01, MEN-02, MEN-05).
Prova: executar `npm run dev`, escolher `3`, `4` e `5` e registrar o output no README.

## Handoff

**Settled mid-build:** `cadastrarLivro()` e `realizarVenda()` aceitam um `Interface` opcional para reutilizar o único `readline` criado por `main()`, evitando duas interfaces sobre `process.stdin`. Validação do menu em funções puras em `src/entrada.ts` (ADR-0001). C1 registrado no README.
**Dispatched:** none
**Walked:** none
