# Código Norte — Plano de implementação

**Data:** 9 de dezembro de 2026  
**Status:** plano revisado com ajustes aprovados por Pedro  
**Arquitetura:** Vite + React + TypeScript estrito  
**Objetivo:** entregar uma prova de conceito pública, rápida e bem testada, focada em conteúdo e qualidade — sem complexidade desnecessária de framework.

## 1. Princípios de implementação

1. **Entrega boa em tempo adequado** vale mais que complexidade exibida.
2. **Conteúdo e dados são o produto**; framework é meio.
3. **Acessibilidade desde o primeiro componente**, não como etapa final.
4. **Sem backend no MVP**: sem banco, autenticação, CMS ou API própria.
5. **Dados locais estruturados e validados** no build.
6. **IA com revisão humana**: Copilot acelera, Pedro decide e valida.
7. **Cada fase termina com algo verificável**: build, testes, preview ou documento.

## 2. Stack aprovada

- Vite.
- React.
- TypeScript em modo estrito.
- CSS Modules com tokens da identidade visual.
- npm como gerenciador de pacotes e Node LTS fixado no projeto.
- Dados em arquivos TypeScript/JSON validados com Zod em teste/build.
- Conteúdo inicialmente em dados/componentes TypeScript; MDX fora do início e só entra se textos longos ficarem difíceis de manter.
- Vitest + Testing Library.
- Playwright para fluxos críticos.
- ESLint + checagem de tipos.
- GitHub Actions para CI.
- Vercel para deploy estático/preview.
- Metadados, Open Graph, `robots.txt` e sitemap configurados explicitamente.

Fora do MVP:

- Next.js.
- Banco de dados.
- Autenticação.
- CMS.
- Analytics.
- Domínio próprio.
- Contas sociais.
- Coleta de dados pessoais.

## 3. Estrutura sugerida do repositório

```text
codigo-norte/
├─ .github/
│  ├─ ISSUE_TEMPLATE/
│  ├─ pull_request_template.md
│  └─ workflows/ci.yml
├─ docs/
│  ├─ REQUISITOS.md
│  ├─ COMPARATIVO-ARQUITETURA.md
│  ├─ METODOLOGIA-SALARIAL.md
│  ├─ INVENTARIO-CONTEUDO.md
│  └─ DECISOES.md
├─ public/
│  ├─ favicon.svg
│  ├─ og-image.svg
│  ├─ robots.txt
│  └─ sitemap.xml
├─ src/
│  ├─ app/
│  │  ├─ App.tsx
│  │  └─ main.tsx
│  ├─ components/
│  │  ├─ brand/
│  │  ├─ layout/
│  │  ├─ navigation/
│  │  ├─ diagnostic/
│  │  ├─ careers/
│  │  ├─ stacks/
│  │  ├─ salaries/
│  │  ├─ study/
│  │  ├─ checklist/
│  │  └─ ui/
│  ├─ content/
│  ├─ data/
│  │  ├─ careers.ts
│  │  ├─ stacks.ts
│  │  ├─ salaries.ts
│  │  ├─ sources.ts
│  │  └─ schemas.ts
│  ├─ hooks/
│  ├─ styles/
│  │  ├─ tokens.css
│  │  └─ global.css
│  └─ test/
├─ tests/e2e/
├─ .github/muse-instructions.md
├─ README.md
├─ package.json
├─ tsconfig.json
└─ vite.config.ts
```

Observação: `.github/muse-instructions.md` deve registrar convenções, acessibilidade, testes, tom editorial e limites de dados para uso consistente do Copilot.

## 4. Modelo de dados inicial

### 4.1 Fonte

```ts
type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  publishedAt?: string;
  accessedAt: string;
  period?: string;
  sampleSize?: number;
  scope: string;
  limitations: string[];
  confidence: "alta" | "media" | "baixa";
};
```

### 4.2 Carreira

```ts
type Career = {
  id: string;
  name: string;
  summary: string;
  depth: "completa" | "guia-entrada";
  subareas: string[];
  entryPaths: string[];
  fundamentals: string[];
  tools: string[];
  companyContexts: string[];
  portfolioProjects: string[];
  myths: string[];
  sourceIds: string[];
  updatedAt: string;
};
```

### 4.3 Stack

```ts
type Stack = {
  id: string;
  name: string;
  careerIds: string[];
  technologies: string[];
  demandNotes: string;
  learningCurve: "baixa" | "media" | "alta";
  companyTypes: string[];
  strengths: string[];
  tradeoffs: string[];
  sourceIds: string[];
  updatedAt: string;
};
```

### 4.4 Salário

```ts
type SalaryEstimate = {
  id: string;
  sourceId: string;
  careerId?: string;
  stackId?: string;
  level: "estagio" | "junior" | "pleno" | "senior" | "especialista" | "tech-lead";
  contract: "bolsa-estagio" | "clt" | "pj" | "outro" | "geral";
  geography: string;
  remote?: boolean;
  average?: number;
  median?: number;
  range?: { min: number; max: number };
  sampleSize?: number;
  period: string;
  limitations: string[];
};
```

Regra: nenhum salário entra na interface sem `sourceId`, período, escopo e limitações.

## 5. Fases de implementação

### Fase 0/1 — Repositório e fundação no primeiro PR útil

Objetivo: entregar base pública funcionando, não apenas documentos.

- Criar repositório público `codigo-norte` no GitHub de Pedro, somente após autorização.
- Adicionar README com visão, assinatura, stack, como rodar, testes e status de prova de conceito.
- Mover requisitos, comparativo, identidade e protótipo como referências.
- Criar templates de issue e pull request.
- Criar instruções do Copilot.
- Inicializar Vite + React + TypeScript estrito com npm e Node LTS fixado.
- Configurar ESLint, formatação e scripts.
- Criar tokens CSS, CSS Modules e estilos globais.
- Implementar logo como componente acessível.
- Criar layout base: header fixo, progresso de leitura, main, footer.
- Configurar metadados, favicon, Open Graph, robots e sitemap.
- Configurar Vitest, Testing Library e Playwright com smoke test inicial.
- Configurar GitHub Actions: lint, tipos, testes e build.
- Exigir CI verde antes de merge, sem travar projeto solo com revisão obrigatória de outra pessoa.

**Pronto quando:** repositório explica o projeto e `lint`, `typecheck`, `test` e `build` passam localmente e no CI.

### Fase 2 — Abertura e diagnóstico

- Converter o protótipo aprovado em componentes React.
- Hero com mapa conceitual em SVG acessível.
- Diagnóstico por momento, interesse e tipo de empresa.
- Resultado com direção inicial e próximos passos.
- Estado na URL apenas se simples e sem dados pessoais.
- Testes de componente e fluxo E2E do diagnóstico.

**Pronto quando:** visitante entende a proposta em segundos, recebe direção inicial sem cadastro e existe **Preview 0.1** publicado na Vercel com abertura, diagnóstico e índice.

### Fase 3 — Carreiras e stacks

- Criar schemas e dados iniciais.
- Web/full stack e QA com conteúdo completo.
- DevOps, mobile, dados e segurança com guias de entrada.
- Comparador de duas/três stacks.
- Filtros por carreira e tipo de empresa quando os dados sustentarem.
- Fontes e data de atualização visíveis.

**Pronto quando:** nenhuma recomendação aparece como ranking absoluto e trade-offs estão explícitos.

### Fase 4 — Salários e metodologia

- Detalhar metodologia de uso da Pesquisa Salarial de Programadores 2026 do Código Fonte TV.
- Extrair apenas valores necessários, com atribuição e link.
- Separar estágio, júnior, pleno, sênior, especialista/tech lead.
- Separar CLT, PJ e bolsa quando a fonte permitir.
- Mostrar estado/remoto apenas com amostra e contexto.
- Exibir “dados insuficientes” onde não houver base defensável.
- Criar gráficos acessíveis com tabela/texto alternativo.

**Pronto quando:** cada número pode ser rastreado até fonte, período, escopo e limitação.

### Fase 5 — Estudos, menos ruído e IA

- Técnicas de estudo com referências.
- Estratégias de foco e filtragem de informação.
- Fluxo de IA com fundamentos, documentação, revisão e testes.
- Separar evidência, experiência pessoal e opinião.

**Pronto quando:** conteúdo ajuda a executar sem alarmismo nem promessa milagrosa.

### Fase 6 — Plano de ação, sobre e fechamento

- Checklist local marcável, sem envio de dados.
- Seção Sobre o projeto/autor com “PC.” recriado como ativo acessível.
- Experiência real de Pedro sem exageros e sem sinalizar busca de emprego.
- Links para GitHub, LinkedIn e portfólio.
- Revisão completa de textos, fontes e âncoras.

**Pronto quando:** página conta uma história completa, do diagnóstico ao plano de ação.

### Fase 7 — Qualidade e publicação da prova de conceito

- Testes unitários, componentes, schemas e E2E.
- Teste manual por teclado e mobile.
- Lighthouse/Web Vitals.
- Verificação de links externos.
- Revisão de acessibilidade e contraste.
- Deploy preview e depois produção na Vercel.
- README atualizado com link público, decisões e aprendizados.

**Pronto quando:** build publicado corresponde ao commit aprovado e critérios de aceite do MVP estão marcados.

## 6. Backlog inicial de issues

1. `chore: inicializar Vite + React + TypeScript estrito`
2. `chore: configurar ESLint, Vitest, Testing Library e Playwright`
3. `ci: adicionar lint, typecheck, testes e build no GitHub Actions`
4. `feat: criar tokens visuais e componente de logo acessível`
5. `feat: implementar header fixo, progresso de leitura e navegação por âncoras`
6. `feat: implementar hero e mapa conceitual`
7. `feat: implementar diagnóstico inicial`
8. `data: criar schemas de fontes, carreiras, stacks e salários`
9. `content: publicar carreira web/full stack`
10. `content: publicar carreira QA/testes e automação`
11. `content: publicar guias de entrada das demais carreiras`
12. `feat: implementar comparador de stacks`
13. `docs: detalhar metodologia salarial com referência ao Código Fonte TV`
14. `feat: implementar explorador salarial com fontes e limitações`
15. `content: publicar como estudar, menos ruído e IA com critério`
16. `feat: implementar checklist local do plano de ação`
17. `content: publicar sobre o projeto e o desenvolvedor`
18. `test: cobrir fluxos críticos com Playwright`
19. `a11y: auditar teclado, foco, contraste e gráficos`
20. `deploy: publicar prova de conceito na Vercel`

## 7. Fluxo de trabalho com Copilot

Para cada issue:

1. Escrever objetivo, contexto, critérios de aceite e fora de escopo.
2. Pedir ao Copilot plano ou implementação pequena.
3. Revisar diff manualmente.
4. Rodar lint, tipos e testes.
5. Registrar decisões relevantes no PR.
6. Não aceitar código, texto ou dado sem fonte/validação.
7. Manter commits pequenos e mensagens claras.

Artefatos que provam processo:

- issues;
- branches e PRs;
- instruções do Copilot;
- testes;
- decisões documentadas;
- README com aprendizados;
- histórico de correções.

## 8. Critérios de qualidade por entrega

- Build passa.
- TypeScript estrito sem erros.
- Lint sem erros.
- Testes relevantes passam.
- Sem coleta de dados pessoais.
- Acessibilidade básica verificada.
- Conteúdo com fonte quando fizer afirmação factual relevante.
- Nenhum dado salarial sem origem e limitação.
- Interface responsiva em mobile e desktop.
- PR explica o que mudou, por quê e como foi testado.

## 9. Riscos de implementação

| Risco | Mitigação |
|---|---|
| Escopo crescer demais | MVP por fases e issues pequenas |
| Conteúdo virar texto genérico | Fontes, experiência real e trade-offs |
| Salários serem mal interpretados | Metodologia visível e “dados insuficientes” |
| SPA prejudicar SEO | Metadados explícitos, conteúdo semântico e avaliação de pré-renderização se necessário |
| Copilot gerar código inconsistente | Instruções, revisão, testes e PRs pequenos |
| Página longa ficar pesada | Componentes enxutos, imagens otimizadas e medição de performance |
| Acessibilidade ficar para o fim | Critérios em cada componente e teste manual contínuo |

## 10. Próxima decisão

Autorizar ou não a criação do repositório público `codigo-norte` e o início da Fase 0/1.
