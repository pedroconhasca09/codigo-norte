# Código Norte — Next.js versus Vite + React

**Data:** 9 de dezembro de 2026  
**Contexto:** prova de conceito pública, página única informativa, React/TypeScript, GitHub Copilot Pro, repositório GitHub e deploy na Vercel. Sem domínio próprio, contas sociais, analytics, banco de dados ou autenticação no MVP.

## Pergunta

O Código Norte precisa do framework Next.js ou Vite + React atende melhor?

## Resposta curta

**Não precisa.** Vite + React é suficiente e mais simples para a página única. Next.js só se justifica se Pedro quiser demonstrar uma arquitetura web mais completa, com geração estática, SEO/metadados estruturados, integração nativa com Vercel e caminho de expansão para rotas/APIs.

## Comparativo por critério

| Critério | Next.js | Vite + React | Leitura para o Código Norte |
|---|---|---|---|
| Simplicidade inicial | Média: convenções, Server/Client Components e build próprio | Alta: SPA React direta e familiar | Vite vence |
| Velocidade de desenvolvimento local | Boa, mas com mais camadas | Excelente, HMR muito rápido | Vite vence |
| SEO e HTML inicial | Forte com SSG/SSR e metadados estruturados | SPA exige cuidado extra; conteúdo pode depender de JS | Next vence |
| Compartilhamento social | Metadados e imagem social bem integrados | Possível, mas mais manual | Next vence |
| Performance | Pode enviar menos JS com Server Components | Bundle SPA pode crescer se tudo virar cliente | Next vence se usado com disciplina |
| Interatividade | Diagnóstico/filtros como Client Components | Natural em SPA | Empate |
| Conteúdo/MDX | Ecossistema maduro, mas exige integração | Possível com plugins | Leve vantagem Next |
| Dados estruturados | Validação no build e renderização estática | Validação no build também é possível | Empate |
| Testes | Vitest/Testing Library/Playwright funcionam | Mesma stack, setup mais simples | Leve vantagem Vite |
| Deploy na Vercel | Integração nativa | Também simples | Leve vantagem Next |
| Expansão futura | Rotas, APIs, SSR, ISR e áreas separadas | Exige adicionar roteamento/backend depois | Next vence |
| Prova técnica para portfólio | Demonstra framework full stack de mercado | Demonstra React/TypeScript com menos ruído | Depende do objetivo |
| Risco de overengineering | Maior | Menor | Vite vence |
| Curva de aprendizado | Maior | Menor | Vite vence |

## Pontuação orientativa

Pesos pensados para prova de conceito pública, não para produto comercial.

| Objetivo | Peso | Next.js | Vite + React |
|---|---:|---:|---:|
| Simplicidade e foco no conteúdo | 25% | 3/5 | 5/5 |
| Prova técnica React/TypeScript | 25% | 5/5 | 4/5 |
| SEO/compartilhamento | 15% | 5/5 | 3/5 |
| Performance | 15% | 5/5 | 4/5 |
| Expansão futura | 10% | 5/5 | 3/5 |
| Manutenção | 10% | 3/5 | 5/5 |
| **Total ponderado** | **100%** | **4,30/5** | **4,10/5** |

A diferença é pequena. Se simplicidade pesar mais que expansão/SEO, Vite vence. Se prova full stack e publicação profissional pesarem mais, Next vence.

## Quando escolher Vite + React

- Publicar a prova de conceito o quanto antes.
- Priorizar conteúdo, dados e testes em vez de framework.
- Evitar Server Components e convenções adicionais.
- Manter arquitetura mínima: SPA estática, dados locais validados e deploy simples.

## Quando escolher Next.js

- Demonstrar ciclo web completo com React/TypeScript e Vercel.
- Ter HTML estático, SEO e metadados fortes desde o início.
- Permitir expansão para páginas, APIs ou dados dinâmicos sem migração.
- Mostrar decisões arquiteturais mais próximas de produto real.

## Recomendação

Para o objetivo declarado por Pedro — **prova de conceito do uso técnico de TypeScript, React e GitHub Copilot Pro no ciclo de desenvolvimento web, com GitHub e Vercel** — a recomendação continua sendo **Next.js enxuto**:

- página única gerada estaticamente;
- poucos Client Components;
- sem banco, autenticação, CMS ou API desnecessária;
- dados locais estruturados e validados;
- testes, CI e documentação de decisões.

Se Pedro preferir reduzir complexidade e focar quase só em conteúdo, **Vite + React** é uma escolha tecnicamente defensável e não diminui a qualidade do projeto.

## Decisão

Pedro escolheu **Vite + React** em 9 de dezembro de 2026. A justificativa registrada é que o mercado não valoriza apenas complexidade de framework, mas também em quanto tempo o desenvolvedor consegue entregar um produto bom. Para esta prova de conceito, simplicidade, foco em conteúdo e velocidade de entrega pesam mais que expansão futura e recursos avançados do Next.js.
