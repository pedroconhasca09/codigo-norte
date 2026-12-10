# Código Norte — Revisão de pendências

**Data:** 9 de dezembro de 2026  
**Objetivo:** transformar pendências em decisões simples, na ordem certa.

## Resumo executivo

Atualização de 9 de dezembro de 2026: Pedro aprovou a profundidade do MVP, validou inventário/modelo/testes como derivados dos requisitos, indicou a Pesquisa Salarial de Programadores 2026 do Código Fonte TV como referência salarial e decidiu não registrar domínios, não criar contas sociais, não fazer análise profissional de marca e não implementar analytics por agora, por se tratar de prova de conceito. Após comparativo, Pedro escolheu Vite + React em vez de Next.js para reduzir complexidade, focar em conteúdo e entregar um produto bom em menos tempo.

## 1. Domínios

**Situação:** em 9 de dezembro de 2026, `codigonorte.com.br` e `codigonorte.dev.br` apareciam disponíveis por R$ 40 cada no primeiro ano; `codigonorte.dev` aparecia por US$ 8,75 no primeiro ano, com renovação de US$ 12,87. Disponibilidade pode mudar.

**Recomendação:** registrar agora `codigonorte.com.br` e `codigonorte.dev.br`. O primeiro é o endereço principal brasileiro; o segundo protege a marca no ecossistema dev. Avaliar `codigonorte.dev` depois, se houver intenção internacional ou desejo de proteção adicional.

**Custo estimado da recomendação:** R$ 80 no primeiro ano, sem considerar alterações de preço ou taxas.

**Se adiar:** o projeto continua, mas há risco de perder o domínio principal.

**Decisão de Pedro (2026-12-09):** não registrar domínios por agora, por se tratar de prova de conceito.

## 2. Contas sociais `@codigonortedev`

**Situação:** o usuário não foi encontrado publicamente em GitHub, Instagram, YouTube e LinkedIn, mas isso não garante disponibilidade.

**Recomendação:** não criar todas as contas agora. Primeiro definir se o projeto terá presença social ativa. Se houver, priorizar GitHub e LinkedIn; Instagram e YouTube só com plano mínimo de conteúdo.

**Se adiar:** pequeno risco de outra pessoa registrar o usuário.

**Decisão de Pedro (2026-12-09):** não criar contas sociais por agora.

## 3. Marca no INPI

**Situação:** busca preliminar não encontrou marca exata/radical “CÓDIGO NORTE”, mas isso não garante registrabilidade. Há uso mexicano de tecnologia/IA com o mesmo nome e `.com` ocupado.

**Recomendação:** não contratar análise profissional nem depositar marca antes de validar o projeto. Reavaliar antes de monetização, investimento relevante em mídia ou expansão.

**Se adiar:** risco jurídico residual baixo a moderado no Brasil, conforme triagem inicial; não é parecer jurídico.

**Decisão de Pedro (2026-12-09):** não fazer análise profissional de marca por agora.

## 4. Fontes e metodologia salariais

**Situação:** Pedro indicou a Pesquisa Salarial de Programadores 2026 do Código Fonte TV como referência salarial inicial (17.046 participantes; coleta de 23 de fevereiro a 9 de junho de 2026; formulário aberto e anônimo, respostas autodeclaradas e viés de amostragem por conveniência). Deve ser citada e contextualizada, não tratada como censo ou verdade única. Metodologia/triangulação continua a ser o maior risco de credibilidade antes de publicar números.

**Recomendação:** pesquisar e comparar fontes oficiais, pesquisas comunitárias e plataformas de vagas; definir triangulação, rótulos de confiança e regras para “dados insuficientes” antes de publicar números.

**Entregável sugerido:** documento de metodologia salarial com fontes candidatas, cobertura, amostra, viés, atualização, licença/uso e decisão de inclusão.

**Se adiar:** a estrutura do site avança, mas a seção salarial não deve ser publicada com números improvisados.

**Decisão de Pedro (2026-12-09):** usar a pesquisa do Código Fonte como referência inicial, sempre com período, amostra e limitações; aprovar metodologia final antes de publicar números.

## 5. Profundidade das carreiras no MVP

**Proposta atual:**

- Web/full stack e QA/testes com conteúdo completo primeiro.
- DevOps, mobile, dados e segurança com guias sólidos de entrada.
- Todas as sete áreas presentes desde o início, sem fingir profundidade igual.

**Recomendação:** aprovar essa proposta. Ela usa a experiência direta de Pedro onde ela é mais forte e mantém o mapa completo para o visitante.

**Se não aprovar:** definir quais áreas terão conteúdo completo e quais ficam para depois.

**Decisão de Pedro (2026-12-09):** aprovada — web/full stack e QA completos primeiro; demais áreas com guias sólidos de entrada.

## 6. Arquitetura técnica

**Proposta atual:** Next.js, React, TypeScript estrito, conteúdo estruturado/MDX, dados validados com schema, Vitest/Testing Library, Playwright, ESLint, GitHub Actions e Vercel.

**Recomendação:** aprovar. A arquitetura demonstra exatamente as competências que o projeto quer provar e mantém conteúdo/dados versionáveis.

**Cuidado:** não transformar o MVP em excesso de infraestrutura. Banco de dados, autenticação e CMS ficam fora até existir necessidade real.

**Decisão de Pedro (2026-12-09):** arquitetura aprovada inicialmente; após o comparativo Next.js × Vite + React apresentado às 20:28 (America/Sao_Paulo), falta apenas a confirmação final entre Next.js enxuto (recomendado, 4,30/5) e Vite + React (4,10/5).

## 7. Inventário de conteúdo e modelo de dados

**Situação:** pode ser derivado dos requisitos aprovados.

**Recomendação:** criar inventário por seção e schemas para carreiras, stacks, salários, fontes, técnicas de estudo e checklist. Cada item deve ter fonte, data e nível de confiança quando aplicável.

**Decisão de Pedro (2026-12-09):** validado como derivado dos requisitos; próximo entregável após a confirmação final da arquitetura.

## 8. Repositório GitHub

**Situação:** nenhum repositório foi criado.

**Recomendação:** criar repositório público somente depois de aprovar arquitetura e estrutura inicial, já com README, requisitos, identidade, instruções do Copilot, templates de issue/PR e CI básico.

**Nome sugerido:** `codigo-norte`.

**Decisão de Pedro:** autorizar criação quando chegar a fase de implementação.

## 9. Estratégia de testes e publicação

**Recomendação derivada dos requisitos:**

- Testes de componentes e lógica do diagnóstico/comparadores.
- Testes de schemas e integridade dos dados.
- Playwright para navegação, diagnóstico, filtros e checklist.
- Acessibilidade automatizada como apoio, sem substituir teste manual por teclado.
- Lighthouse/Web Vitals antes da publicação.
- CI com lint, tipos, testes e build.

**Decisão de Pedro (2026-12-09):** validada como derivada dos requisitos.

## 10. Logotipo pessoal “PC.”

**Situação:** Pedro prefere usar o logotipo profissional “PC.” em vez de foto. O ativo ainda precisa ser extraído ou recriado com fidelidade e acessibilidade.

**Recomendação:** recriar como SVG/componente durante a implementação da seção Sobre, sem hotlink e sem distorcer a identidade do portfólio.

**Decisão de Pedro:** validar visualmente quando estiver pronto.

## 11. Analytics e privacidade

**Recomendação:** lançar o MVP sem analytics e sem coleta de dados pessoais. Se depois houver necessidade de medir uso, escolher solução mínima, transparente e respeitosa à privacidade.

**Decisão de Pedro (2026-12-09):** não implementar analytics por agora.

## Próxima ordem de trabalho

1. Confirmação final: Next.js enxuto ou Vite + React.
2. Inventário de conteúdo, modelo de dados e estratégia de testes derivados dos requisitos.
3. Metodologia salarial a partir da referência do Código Fonte, antes de publicar números.
4. Repositório e implementação, quando Pedro autorizar.
5. Domínios, contas sociais, marca e analytics: adiados por decisão de Pedro (prova de conceito).
