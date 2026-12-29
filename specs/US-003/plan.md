# Plano · US-003

**Spec**: `specs/US-003/spec.md`
**Status**: Draft

## Arquivos

| Arquivo | Ação |
| --- | --- |
| `src/LivrariaVirtual.ts` | adicionar `listarLivrosImpressos()`, `listarLivrosEletronicos()` e `listarLivros()` |
| `src/LivrariaVirtual.test.ts` | cobrir LIS-01 a LIS-05 |
| `src/LivrariaVirtual.ts` (`realizarVenda`) | trocar qualquer listagem própria pela chamada aos métodos acima (LIS-06) |

## Fluxo

Cada listagem percorre o array do tipo e imprime a linha devolvida por `toString()`. `listarLivros()` chama as duas, nessa ordem: impressos e eletrônicos. Com array vazio, imprime a mensagem e volta ao menu.

## Testes

LIS-01 a LIS-06 com Vitest; LIS-06 é verificado pela chamada aos métodos de listagem dentro de `realizarVenda()`.

## Riscos

| Risco | Mitigação |
| --- | --- |
| Listagem duplicada na venda | Usar os métodos existentes, sem copiar formatação |

## Decisões

Nenhuma decisão nova; ADR-0001 mantém a listagem como método de saída separado da regra.
