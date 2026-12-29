# ADR-0002 · "Ambos" sem espaço para um dos tipos

Status: Accepted
Data: 2026-12-20

## Contexto

No cadastro "ambos", podem existir vagas para apenas um dos tipos: `impressos` cheio com `eletronicos` livre, ou o contrário. O enunciado pede uma decisão explícita, registrada no README.

## Decisão

Verificar os dois limites antes de pedir qualquer dado. Se um dos arrays estiver cheio, exibir mensagem que diz qual limite foi atingido e não cadastrar nada. Com espaço nos dois, pedir os dados comuns uma vez e criar os dois objetos.

## Alternativas consideradas

1. Cadastrar só o tipo que cabe · descartada: cria estado parcial e o usuário não entende por que recebeu só um livro.
2. Pedir os dados e decidir depois · descartada: o usuário digita tudo à toa.

## Consequências

Positivas: nenhum cadastro parcial, nenhuma digitação desperdiçada. Negativas: quando um tipo está cheio, o outro também fica bloqueado no modo "ambos" (o cadastro do tipo livre continua disponível separadamente).
