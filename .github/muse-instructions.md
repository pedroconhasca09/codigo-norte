# Instruções do GitHub Copilot — Código Norte

Este arquivo deve ser copiado para `.github/muse-instructions.md` no repositório.

## Projeto

Código Norte é um site informativo público em página única para orientar pessoas que buscam estágio ou primeira vaga júnior em desenvolvimento de software. Assinatura: “Carreiras, stacks e salários para quem está começando em desenvolvimento.”

Não é landing page comercial, não é blog, não é curso, não é banco de vagas e não promete emprego ou salário.

## Stack aprovada

- Vite + React + TypeScript estrito.
- CSS Modules + tokens CSS.
- npm.
- Dados locais estruturados e validados.
- Vitest + Testing Library.
- Playwright para fluxos críticos.
- ESLint + typecheck.
- GitHub Actions.
- Vercel para preview/deploy estático.

Não introduzir Next.js, backend, banco de dados, autenticação, CMS, analytics ou MDX no MVP sem aprovação explícita de Pedro.

## Documentos de referência

Antes de implementar, leia:

- `docs/REQUISITOS.md`
- `docs/INVENTARIO-CONTEUDO.md`
- `docs/PLANO-IMPLEMENTACAO.md`
- `docs/METODOLOGIA-SALARIAL.md` quando houver salários/dados

Se houver conflito entre sugestão de código e documento aprovado, siga o documento e avise Pedro.

## Conteúdo e dados

- Não inventar tecnologias, experiências, fontes, amostras ou salários.
- Salário somente com fonte, período, escopo, métrica, amostra quando houver e limitações.
- Média geral por estado/stack não é salário júnior.
- CLT, PJ e bolsa de estágio devem ficar separados.
- Dizer “dados insuficientes” em vez de extrapolar.
- Não declarar “melhor stack” em absoluto; apresentar trade-offs por contexto.
- Separar evidência, dado de mercado, experiência de Pedro e opinião.
- Tom acolhedor, direto e tecnicamente responsável, sem alarmismo nem promessa milagrosa.

## Acessibilidade

- HTML semântico.
- Navegação por teclado e foco visível.
- Contraste suficiente.
- Textos alternativos e nomes acessíveis.
- Gráficos com tabela ou texto alternativo.
- Respeitar `prefers-reduced-motion`.
- Alvos de toque adequados no mobile.

## Código

- Componentes pequenos e reutilizáveis.
- TypeScript estrito, sem `any` sem justificativa.
- CSS Modules com tokens; evitar estilos globais desnecessários.
- Sem coleta de dados pessoais.
- Sem segredos no repositório.
- Dependência nova só com justificativa clara.
- Mudanças pequenas, focadas na issue.

## Testes e qualidade

Para cada mudança relevante:

- Atualizar ou adicionar testes proporcionais ao risco.
- Rodar `npm run lint`.
- Rodar `npm run typecheck`.
- Rodar `npm run test`.
- Rodar `npm run build`.
- Explicar como testar manualmente.

## Processo

- Trabalhar por issue e branch.
- Abrir pull request mesmo em projeto solo.
- Registrar decisões relevantes no PR.
- Não alterar decisões aprovadas sem perguntar a Pedro.
- Se algo estiver ambíguo, parar e perguntar antes de implementar.
