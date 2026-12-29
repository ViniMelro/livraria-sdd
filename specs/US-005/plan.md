# Plano · US-005

**Spec**: `specs/US-005/spec.md`
**Status**: Draft

## Arquivos

| Arquivo | Ação |
| --- | --- |
| `src/LivrariaVirtual.ts` | adicionar `main()` static com o laço do menu |
| `src/entrada.ts` | funções de leitura e validação com `readline/promises` |
| `src/entrada.test.ts` | cobrir MEN-03 e MEN-04 com funções puras de validação |
| `src/main.ts` | criar ponto de entrada com `await LivrariaVirtual.main()` |

## Fluxo

`main()` cria a livraria, imprime as opções, lê a escolha e chama `cadastrarLivro()`, `realizarVenda()`, `listarLivros()`, `listarVendas()` ou encerra. O laço continua até a opção `5`.

A validação de números fica em funções puras em `src/entrada.ts`, testáveis sem simular teclado. O método do menu chama essas funções e repete a pergunta quando recebem valor inválido.

## Testes

MEN-01 a MEN-06. MEN-01, MEN-02 e MEN-05 são verificados por leitura do código e execução de `npm run dev`; MEN-03 e MEN-04 têm testes em `src/entrada.test.ts`.

## Riscos

| Risco | Mitigação |
| --- | --- |
| `readline` manter o processo aberto | Fechar a interface na opção `5` |
| Validação misturada com regra | Manter validação em `src/entrada.ts` (ADR-0001) |

## Decisões

ADR-0001 mantém o menu como camada fina sobre os métodos de regra.
