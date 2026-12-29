# ADR-0003 · Cálculo do frete na venda

Status: Accepted
Data: 2026-12-20

## Contexto

O valor da venda soma preços e o frete só dos livros impressos. `Venda` guarda `Livro[]` e não deve precisar conhecer o tipo concreto de cada item.

## Decisão

Adicionar `getFrete(): number` a `Livro`: retorna `0` em `Livro`/`Eletronico` e o valor do frete em `Impresso`. `Venda` calcula o total somando `getPreco() + getFrete()` de cada livro. O enunciado permite métodos extras além do UML.

## Alternativas consideradas

1. `livro instanceof Impresso` dentro de `Venda` · descartada: acopla a regra ao tipo concreto e quebra o polimorfismo.
2. Campo `frete` em `Livro` · descartada: `Eletronico` passaria a ter um atributo que não possui.

## Consequências

Positivas: `Venda` não pergunta o tipo; novo tipo de livro entra no cálculo sem mudar `Venda`. Negativas: um método a mais no domínio, fora da lista do diagrama.
