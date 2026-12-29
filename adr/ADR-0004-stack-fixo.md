# ADR-0004 · Stack fixo dos documentos 1 e 2

Status: Accepted
Data: 2026-12-20

## Contexto

O usuário determinou: "Certo, garanta que o stack definido nos docs 1 e 2 nao seja alterado". Os dois documentos fixam o mesmo conjunto de ferramentas e comandos; a rodada 2 muda o processo, não a tecnologia.

## Decisão

Manter exatamente o stack dos documentos:

| Item | Valor fixado |
| --- | --- |
| Runtime | Node LTS |
| Módulos | `npm pkg set type=module` (ESM), imports com extensão `.js` |
| TypeScript | `strict`, `target es2022`, `module nodenext`, `rootDir src`, `outDir dist` |
| Execução | `tsx src/main.ts` via `npm run dev` |
| Testes | `vitest run` via `npm test` |
| Tipos | `@types/node` |

Comandos de inicialização do documento 1, seção 12:

```bash
npm init -y
npm pkg set type=module
npm install -D typescript tsx vitest @types/node
npx tsc --init --strict --target es2022 --module nodenext --rootDir src --outDir dist
npm pkg set "scripts.dev=tsx src/main.ts" "scripts.test=vitest run"
```

Nenhuma dependência, runner, transpilador ou versão de runtime será trocado ou acrescentado sem autorização explícita. A skill `tlc-spec-driven` participa apenas como metodologia; seus scripts Python não entram neste projeto.

## Alternativas consideradas

1. Trocar Vitest por outro runner · descartada: altera o stack definido.
2. Usar `ts-node` ou compilação para desenvolvimento · descartada: o documento 1 fixa `tsx`.
3. Instalar dependências da skill · descartada: o usuário vetou Python no projeto.

## Consequências

Positivas: os testes de aceitação ocultos encontram o mesmo ambiente esperado; comparabilidade entre as rodadas 1 e 2 preservada. Negativas: nenhuma liberdade para substituir ferramenta sem pedir autorização.
