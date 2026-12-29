# Plano · US-001

**Spec**: `specs/US-001/spec.md`
**Status**: Draft

## Arquivos

| Arquivo | Ação |
| --- | --- |
| `src/Livro.ts` | criar classe abstrata com atributos comuns, getters/setters e `toString()` |
| `src/Impresso.ts` | criar subclasse com `frete`, `estoque`, `atualizarEstoque()` e `toString()` |
| `src/Eletronico.ts` | criar subclasse com `tamanho` e `toString()` |
| `src/Livro.test.ts`, `src/Impresso.test.ts`, `src/Eletronico.test.ts` | cobrir CAD-01, CAD-02, CAD-03, CAD-05, CAD-06 |
| `src/LivrariaVirtual.ts` | adicionar arrays, contadores, limites e `cadastrarLivro()` |
| `src/LivrariaVirtual.test.ts` | cobrir CAD-04, CAD-07, CAD-08, CAD-09, CAD-10, CAD-11 |

## Fluxo

`cadastrarLivro()` lê o tipo e chama um método de regra sem teclado: `adicionarImpresso()`, `adicionarEletronico()` ou `adicionarAmbos()`. Cada método valida o limite antes de alterar o array.

"Ambos": validar os dois limites primeiro; com espaço nos dois, pedir os dados comuns uma vez, depois frete/estoque e tamanho; por fim criar os dois objetos.

## Testes

CAD-01 a CAD-11 em testes ao lado das classes. As regras são testadas sem simular digitação (ADR-0001).

## Riscos

| Risco | Mitigação |
| --- | --- |
| Esquecer `export` ou a extensão `.js` no import | Cada teste importa a classe do seu próprio arquivo |
| `toString()` esquecer um atributo | Um teste por tipo confere todos os atributos |

## Decisões

ADR-0002 define o comportamento de "ambos" sem espaço.
