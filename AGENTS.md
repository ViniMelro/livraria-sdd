# AGENTS

Instruções para agentes neste repositório (equivalente ao `CLAUDE.md` no OpenCode). Em Windows, `AGENTS.md` e `agents.md` são o mesmo arquivo.

## Leia primeiro

1. `CLAUDE.md` — regras fixas do projeto (UML, nomes, comandos, Git Flow).
2. `skills/tlc-spec-driven/SKILL.md` — metodologia Spec-Driven Development usada neste projeto.
3. `adr/` — decisões já tomadas, antes de qualquer escolha de arquitetura.
4. A spec e as tasks da história que está sendo implementada, antes de qualquer código.

## Stack fixo (não alterar)

Node LTS, TypeScript `strict` com `target es2022`, `module nodenext`, `rootDir src`, `outDir dist`, ESM (`type=module`, imports `.js`), `tsx` em `npm run dev`, `vitest run` em `npm test` e `@types/node`. Comandos de inicialização e detalhes em `adr/ADR-0004-stack-fixo.md`. Nenhuma dependência ou ferramenta é trocada ou acrescentada sem autorização explícita. Python não é usado neste projeto.

## Fluxo obrigatório

Especificar → (Design) → (Tasks) → Executar. Spec aprovada pelo usuário vem antes do código; uma task por vez, teste primeiro, commit por task. Código sem spec aprovada não conta.

Os artefatos exigidos pelo desafio ficam em `docs/` (estimativa, glossário), `specs/` (backlog, spec, plano e tasks por história) e `adr/`. A metodologia da skill é aplicada nesses arquivos: critérios EARS com IDs nas specs, fatias com gate nas tasks e decisões nos ADRs. Não há diretório `.specs/`.

## Comandos

- Rodar: `npm run dev`
- Testar: `npm test`
- **Não usar Python neste projeto.** A pasta `scripts/` da skill não faz parte do repositório; os gates da metodologia (spec, tasks, commits, provas e verificação) são aplicados por leitura dos artefatos, conforme a regra da própria skill para quando não há script disponível.

## Regras para o agente

- Uma task por vez; escreva o teste antes da implementação e mostre `npm test` falhando e depois passando.
- Não altere testes existentes para fazê-los passar; não adicione dependências sem perguntar; não toque em arquivos fora da task.
- Nomes de classes, atributos e métodos exatamente como no UML; um arquivo por classe em `src/`; imports com `.js`.
- Leia o diff inteiro antes de aceitar e confirme que consegue explicar cada linha ao vivo.
- `git push`, force-push, deploy e operações remotas ou destrutivas exigem autorização explícita.

Fonte da metodologia: skill `tlc-spec-driven` instalada via `npx @tech-leads-club/agent-skills install --force --skill tlc-spec-driven`.
