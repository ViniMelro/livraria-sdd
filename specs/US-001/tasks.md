# Tasks · US-001

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Slice gate**: `npm test -- src/Livro.test.ts src/Impresso.test.ts src/Eletronico.test.ts src/LivrariaVirtual.test.ts`
**Run all**: `npm test -- --reporter=verbose`
**Build**: `npx tsc --noEmit; npm test`

## Slices

- [x] **S1** Domínio: `Livro`, `Impresso` e `Eletronico` com getters/setters e `toString` - CAD-01, CAD-02, CAD-03, CAD-05, CAD-06
  Onde: `src/Livro.ts`, `src/Impresso.ts`, `src/Eletronico.ts` e os testes ao lado
- [x] **S2** Cadastro com limites - CAD-04, CAD-07, CAD-11
  Onde: `src/LivrariaVirtual.ts`, `src/LivrariaVirtual.test.ts`
- [ ] **S3** Cadastro "ambos" - CAD-08, CAD-09, CAD-10
  Onde: `src/LivrariaVirtual.ts`, `src/LivrariaVirtual.test.ts`

## Handoff

**Settled mid-build:** none
**Dispatched:** none
**Walked:** none
