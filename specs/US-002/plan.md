# Plano · US-002

**Spec**: `specs/US-002/spec.md`
**Status**: Draft

## Arquivos

| Arquivo | Ação |
| --- | --- |
| `src/Venda.ts` | criar classe com `livros`, `numVendas`, `numero`, `cliente`, `valor`, `addLivro()`, `listarLivros()` e `getFrete()` via `Livro` |
| `src/Venda.test.ts` | cobrir VEN-01, VEN-02, VEN-03, VEN-05, VEN-07 |
| `src/LivrariaVirtual.ts` | adicionar `vendas`, `numVendas`, `realizarVenda()` e `registrarVenda()` sem teclado |
| `src/LivrariaVirtual.test.ts` | cobrir VEN-04, VEN-06, VEN-08, VEN-09 |

## Fluxo

`realizarVenda()` lê cliente e quantidade; para cada livro, mostra a listagem do tipo escolhido (LIS-06) e valida o índice; chama `registrarVenda(cliente, livros)`. Esse método valida `MAX_VENDAS`, cria `Venda`, chama `atualizarEstoque()` dos impressos e devolve a venda para a confirmação.

A numeração é relativa nos testes: a segunda venda tem `numero` igual ao da primeira + 1.

## Testes

VEN-01 a VEN-09 com Vitest. Nenhum teste usa teclado simulado (ADR-0001).

## Riscos

| Risco | Mitigação |
| --- | --- |
| Contador `static` compartilhado entre testes | Comparar números relativos, nunca valores fixos |
| Esquecer frete de algum impresso | Calcular sempre por `getFrete()` (ADR-0003) |

## Decisões

ADR-0001 separa regra de teclado; ADR-0003 define o cálculo do frete.

## Reuso

`listarLivrosImpressos()` e `listarLivrosEletronicos()` de US-003, conforme LIS-06.
