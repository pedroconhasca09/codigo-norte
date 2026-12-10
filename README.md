# Código Norte

Carreiras, stacks e salários para quem está começando em desenvolvimento.

## Visão

Código Norte é uma prova de conceito pública em página única para orientar pessoas que buscam estágio ou primeira vaga júnior em desenvolvimento de software.  
O foco desta fase é estabelecer uma fundação técnica sólida, acessível e testável.

## Assinatura

**Carreiras, stacks e salários para quem está começando em desenvolvimento.**

## Stack aprovada

- Vite
- React
- TypeScript estrito
- CSS Modules + tokens CSS
- npm
- ESLint
- Vitest + Testing Library + jsdom
- GitHub Actions

## Pré-requisitos

- Node.js LTS `22.14.0` (ver [.nvmrc](./.nvmrc))
- npm `10.9.2` ou superior

## Instalação

```bash
npm install
```

## Comandos

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run typecheck
npm run test
npm run test:watch
```

## Testes e qualidade

- `npm run lint`: valida regras de lint para TypeScript/React.
- `npm run typecheck`: valida TypeScript estrito sem emissão de artefatos.
- `npm run test`: executa testes uma única vez (modo CI).
- `npm run test:watch`: executa testes em modo observação.
- `npm run build`: gera build de produção com Vite.

## Estrutura inicial

```text
.
├─ .github/
│  ├─ muse-instructions.md
│  └─ workflows/ci.yml
├─ docs/
├─ public/
│  ├─ favicon.svg
│  └─ og-image.svg
├─ src/
│  ├─ components/brand/CodigoNorteLogo.tsx
│  ├─ styles/
│  │  ├─ global.css
│  │  └─ tokens.css
│  ├─ test/
│  │  ├─ app-smoke.test.tsx
│  │  └─ setup.ts
│  ├─ App.module.css
│  ├─ App.tsx
│  └─ main.tsx
├─ .nvmrc
├─ eslint.config.js
├─ index.html
├─ package.json
├─ tsconfig.app.json
├─ tsconfig.json
├─ tsconfig.node.json
└─ vite.config.ts
```

## Documentação de referência

- [Requisitos](./docs/REQUISITOS.md)
- [Plano de implementação](./docs/PLANO-IMPLEMENTACAO.md)
- [Revisão do plano](./docs/REVISAO-PLANO.md)
- [Inventário de conteúdo](./docs/INVENTARIO-CONTEUDO.md)
- [Metodologia salarial](./docs/METODOLOGIA-SALARIAL.md)
- [Instruções do Copilot](./.github/muse-instructions.md)

## Status da prova de conceito

- ✅ Fundação Vite + React + TypeScript estrito iniciada.
- ✅ Layout semântico mínimo com identidade visual base.
- ✅ Lint, typecheck, testes e build preparados para CI.
- ⏳ Seções de conteúdo (hero completo, diagnóstico, carreiras, stacks e salários) fora do escopo desta issue.
