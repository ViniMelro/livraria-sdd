# Tasks · US-004

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Slice gate**: `npm test -- src/LivrariaVirtual.test.ts`
**Run all**: `npm test -- --reporter=verbose`
**Build**: `npx tsc --noEmit; npm test`

## Slices

- [ ] **S1** `listarVendas()` com número, cliente, livros e valor formatado - VND-01, VND-03
  Onde: `src/LivrariaVirtual.ts`, `src/LivrariaVirtual.test.ts`
- [ ] **S2** Mensagem para lista vazia - VND-02
  Onde: `src/LivrariaVirtual.ts`, `src/LivrariaVirtual.test.ts`

## Handoff

**Settled mid-build:** none
**Dispatched:** none
**Walked:** none
