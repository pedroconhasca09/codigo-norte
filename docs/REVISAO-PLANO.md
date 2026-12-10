# Código Norte — Revisão crítica do plano de implementação

**Data:** 9 de dezembro de 2026  
**Status:** ajustes propostos para aprovação de Pedro

## Veredito

O plano está coerente com a decisão de usar Vite + React, mas pode ficar ainda mais enxuto. O principal risco não é técnico: é gastar tempo demais em estrutura antes de publicar uma primeira fatia útil e bem testada.

## O que está bom

- Arquitetura proporcional a uma prova de conceito.
- Sem backend, banco, autenticação, CMS ou analytics no MVP.
- Conteúdo e dados tratados como produto.
- Acessibilidade e testes desde o início.
- Salários com fonte, período, escopo e limitações.
- Uso do Copilot com revisão humana e artefatos de processo.
- Fases com critérios de “pronto quando”.

## Ajustes recomendados

### 1. Juntar Fase 0 e Fase 1 no primeiro PR útil

Em vez de criar repositório só com documentos e depois scaffold, o primeiro PR deve entregar:

- README;
- documentos-base;
- Vite + React + TypeScript estrito;
- layout mínimo com identidade;
- scripts de lint, typecheck, test e build;
- CI básico.

Isso mostra entrega funcionando desde o início.

### 2. Criar uma fatia vertical publicável cedo

Depois da abertura e diagnóstico, já deve existir preview na Vercel. Não esperar todas as seções para publicar prova de conceito.

Marco sugerido: **Preview 0.1** com header, hero, diagnóstico, índice e metodologia resumida.

### 3. Fazer inventário de conteúdo antes de carreiras/salários

Antes de codificar comparadores, definir:

- textos por seção;
- dados mínimos;
- fontes;
- o que fica fora;
- profundidade real de web/QA e guias das demais áreas.

Isso evita componentes bonitos sem conteúdo sustentado.

### 4. Evitar MDX no início

Para o MVP, dados e textos estruturados em TypeScript tendem a ser mais simples de validar e testar. MDX só entra se textos longos ficarem difíceis de manter em componentes/dados.

### 5. Decidir CSS agora

Recomendação: **CSS Modules + tokens CSS**. Evita framework visual adicional, mantém escopo local e demonstra CSS sólido. Tailwind só se Pedro quiser explicitamente demonstrar essa stack.

### 6. Usar Zod sem inflar o bundle

Validar dados em teste/build. Não é necessário enviar schemas grandes ao navegador se os dados já são locais e validados antes da publicação.

### 7. Playwright enxuto no começo

Na fundação, apenas smoke test da página e diagnóstico. Fluxos E2E crescem junto com filtros, comparador e checklist. Isso evita suíte lenta e frágil cedo demais.

### 8. Branch protection adequada a projeto solo

Exigir CI verde antes de merge, mas não exigir revisão de outra pessoa se isso bloquear Pedro. PR continua útil como registro de decisão e revisão do diff.

### 9. Fixar ambiente

Definir gerenciador de pacotes e versão do Node no README e nos arquivos do projeto. Recomendação inicial: npm + Node LTS, salvo preferência de Pedro.

### 10. Cuidado com dados salariais de terceiros

Usar a Pesquisa Salarial de Programadores 2026 do Código Fonte TV como referência citada, extraindo apenas valores necessários e com atribuição/link. Não copiar base extensa nem apresentar médias como censo. Registrar período, amostra e viés de conveniência.

### 11. SEO proporcional

No MVP: HTML semântico, metadados, Open Graph, robots e sitemap. Pré-renderização só se, depois do preview, SEO/HTML inicial virar problema real.

### 12. Separar preview, MVP e evolução

- **Preview 0.1:** abertura + diagnóstico + índice.
- **MVP prova de conceito:** todas as seções aprovadas com dados e testes.
- **Evolução:** só depois de validar uso, conteúdo e manutenção.

## Ordem revisada sugerida

1. Repositório + scaffold + CI + layout mínimo.
2. Abertura + diagnóstico + preview Vercel.
3. Inventário de conteúdo e modelo de dados.
4. Carreiras e stacks.
5. Metodologia salarial e explorador.
6. Estudos, menos ruído e IA.
7. Checklist, sobre/autor e fechamento.
8. Auditoria de qualidade e publicação do MVP.

## Decisões pequenas para Pedro

- CSS Modules: **aprovado por Pedro**.
- npm: **aprovado por Pedro**.
- Publicar preview já após abertura/diagnóstico: **recomendação adotada**, pois Pedro não sabia responder e o preview reduz risco sem custo relevante.
- Manter MDX fora do início: **recomendação adotada**, pois Pedro não sabia responder e dados/componentes TypeScript são mais simples para o MVP.
