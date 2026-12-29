# Livraria Virtual

Sistema de console para cadastro de livros, vendas e listagens, implementado com o SDD do doc 21 e o modelo UML do doc 11.

## Como rodar

```bash
npm install
npm run dev      # abre o menu (tsx src/main.ts)
npm test         # Vitest
npx tsc --noEmit # checagem TypeScript strict
```

## Stack

Node LTS, TypeScript `strict` (`target es2022`, `module nodenext`, `rootDir src`, `outDir dist`), ESM (`type: module`, imports com `.js`), `tsx`, `vitest` e `@types/node`. Nenhuma dependência adicional.

## Limites e regras

| Limite | Valor |
| --- | --- |
| `MAX_IMPRESSOS` | 10 |
| `MAX_ELETRONICOS` | 20 |
| `MAX_VENDAS` | 50 |

- Cadastro `ambos`: cria um `Impresso` e um `Eletronico` com os mesmos dados comuns, pedidos uma única vez. Se faltar espaço em qualquer um dos dois arrays, o sistema verifica os dois limites **antes** de pedir os dados, avisa e não cadastra nada.
- Valor da venda: soma `getPreco() + getFrete()` de cada livro; `getFrete()` é `0` em `Eletronico` e o frete em `Impresso`. A baixa de estoque chama `atualizarEstoque()` polimorficamente.

## Decisões

Registradas em `adr/`:

- **ADR-0001** · separar as regras de negócio da leitura do teclado.
- **ADR-0002** · cadastro `ambos` sem espaço: validar os dois limites antes de pedir dados.
- **ADR-0003** · `getFrete()` polimórfico em vez de `instanceof` na `Venda`.
- **ADR-0004** · stack fixado pelos docs 1 e 2, sem troca ou dependência extra sem autorização.

Artefatos SDD: `CLAUDE.md`, `AGENTS.md`, `docs/glossario.md`, `docs/estimativa.md`, `specs/backlog.md` e `specs/US-001` a `US-005` (`spec.md`, `plan.md`, `tasks.md`).

## Verificação C1 · menu (`npm run dev`)

Execução com as opções `3`, `4` e depois `5`:

```text
===== LIVRARIA VIRTUAL =====
1 - Cadastrar livro
2 - Realizar venda
3 - Listar livros
4 - Listar vendas
5 - Sair
Opção: Nenhum livro impresso cadastrado.
Nenhum livro eletrônico cadastrado.
===== LIVRARIA VIRTUAL =====
1 - Cadastrar livro
2 - Realizar venda
3 - Listar livros
4 - Listar vendas
5 - Sair
Opção: Nenhuma venda registrada.
===== LIVRARIA VIRTUAL =====
1 - Cadastrar livro
2 - Realizar venda
3 - Listar livros
4 - Listar vendas
5 - Sair
Opção:
```

O menu reaparece após `3` e `4` e o processo encerra com código `0` após `5`. Entradas `9` e `x` exibem `Opção inválida. Digite um número de 1 a 5.` e pedem a opção novamente.

## Entrega

Repositório local com Git Flow (`main`, `develop`, `feature/*`); sem remote, push, release ou tag até autorização explícita.
