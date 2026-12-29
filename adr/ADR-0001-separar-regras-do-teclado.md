# ADR-0001 · Separar regras da leitura do teclado

Status: Accepted
Data: 2026-12-20

## Contexto

O UML põe o menu em `LivrariaVirtual`. Regra misturada com teclado exige simular digitação nos testes e deixa a lógica de negócio sem teste automático.

## Decisão

Cada método de menu lê os dados e chama um método que só recebe os valores e aplica a regra. Os métodos de regra ficam sem entrada/saída e são testados com Vitest.

## Alternativas consideradas

1. Tudo no mesmo método · descartada: exigiria simular digitação nos testes.
2. Classe separada para regras · descartada: o UML exige os métodos em `LivrariaVirtual`.

## Consequências

Positivas: regras testadas com Vitest, menu como camada fina. Negativas: mais métodos em `LivrariaVirtual`.
