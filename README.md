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

## Histórico Git e entrega

Repositório: https://github.com/ViniMelro/livraria-sdd

Git Flow completo: `main` e `develop`; PR #1 aprovou as specs antes do código; PRs #2 a #6 integraram as cinco features na `develop`; PR #7 juntou `release/v1.0.0` na `main` com tag `v1.0.0` e Release no GitHub; PR #8 fez o back-merge na `develop`; PR #9 sincronizou `develop` → `main`; PRs #10 e #11 levaram `docs/estimativa.md` e o README final até a `main`; PR #12 atualiza este resumo. Branches temporárias apagadas.

## O que ficou faltando

- Vídeo de até 5 minutos: não gravado, a pedido.
- Persistência entre execuções e filtro de vendas: fora do escopo obrigatório (listados em `specs/US-004/spec.md`).

## Consultas à IA

A IA atuou como agente de desenvolvimento seguindo o SDD do doc 21 (especificar → planejar → tarefas → executar por slice, com teste antes da implementação). Consultas limitadas aos documentos base do projeto (enunciado, UML, Git Flow e material SDD); nenhuma solução pronta foi copiada e o stack dos docs 1 e 2 foi mantido sem alterações (ADR-0004).
