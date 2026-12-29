# Plano · US-004

**Spec**: `specs/US-004/spec.md`
**Status**: Draft

## Arquivos

| Arquivo | Ação |
| --- | --- |
| `src/LivrariaVirtual.ts` | adicionar `listarVendas()` |
| `src/LivrariaVirtual.test.ts` | cobrir VND-01, VND-02, VND-03 |

## Fluxo

`listarVendas()` percorre `vendas`; para cada uma, lê `getNumero()`, `getCliente()`, `getValor()` e chama `listarLivros()` da venda (VEN-07). Com `vendas` vazio, imprime a mensagem.

## Testes

VND-01 a VND-03 com Vitest, sem teclado simulado.

## Riscos

| Risco | Mitigação |
| --- | --- |
| Mostrar valor sem formatação | Usar `getValor().toFixed(2)` na saída |

## Decisões

Nenhuma decisão nova.
