# Tasks · US-002

**Approved**: 2026-12-20 - user: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado"

**Slice gate**: `npm test -- src/Venda.test.ts src/LivrariaVirtual.test.ts`
**Run all**: `npm test -- --reporter=verbose`
**Build**: `npx tsc --noEmit; npm test`

## Slices

- [x] **S1** Domínio de `Venda`: numeração, valor com frete, `addLivro`, baixa de estoque e `listarLivros` - VEN-01, VEN-02, VEN-03, VEN-05, VEN-07
  Onde: `src/Venda.ts`, `src/Venda.test.ts`
- [x] **S2** `realizarVenda()` com escolha de índice e venda mista - VEN-04, VEN-08, VEN-09
  Onde: `src/LivrariaVirtual.ts`, `src/LivrariaVirtual.test.ts`; usa LIS-06
- [x] **S3** Limite de vendas - VEN-06
  Onde: `src/LivrariaVirtual.ts`, `src/LivrariaVirtual.test.ts`

## Handoff

**Settled mid-build:** `listarLivrosImpressos()` e `listarLivrosEletronicos()` implementadas aqui para reuso em `realizarVenda()` (LIS-06); `listarLivros()` e `listarVendas()` ficam para US-003. `Livro.atualizarEstoque()` é no-op e `Impresso` faz a baixa, evitando `instanceof` em `Venda`.
**Dispatched:** none
**Walked:** none
