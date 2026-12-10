# Código Norte — Documento de requisitos

**Versão:** 0.2  
**Data:** 9 de dezembro de 2026  
**Status:** decisões principais aprovadas por Pedro; projeto tratado como prova de conceito  
**Assinatura:** Carreiras, stacks e salários para quem está começando em desenvolvimento.

> Este documento separa decisões aprovadas, propostas ainda não aprovadas e pendências. Ele deve evoluir junto com o repositório e servir como base para issues, critérios de aceite e uso documentado do GitHub Copilot Pro.

## 1. Visão do produto

### 1.1 O que é

O **Código Norte** é um site informativo público, interativo e em página única, voltado principalmente a pessoas que buscam estágio ou primeira vaga júnior em desenvolvimento de software.

O site ajuda o visitante a:

- entender áreas de carreira em desenvolvimento;
- comparar stacks, linguagens, frameworks e ferramentas;
- relacionar escolhas técnicas a tipos de mercado e empresa;
- interpretar estimativas salariais brasileiras com fontes e limitações;
- estudar com técnicas eficazes e eficientes;
- filtrar excesso de informação que gera ansiedade e prejudica execução;
- usar IA para potencializar produtividade sem pular fundamentos;
- transformar orientação em plano de ação e portfólio.

### 1.2 O que não é

- Não é landing page comercial.
- Não é blog.
- Não é curso.
- Não promete emprego, salário ou resultado garantido.
- Não declara uma linguagem ou stack universalmente “melhor”.
- Não substitui orientação profissional, médica, psicológica, jurídica ou financeira.
- Não sinaliza publicamente que Pedro está buscando emprego.

### 1.3 Tese editorial

**Fundamentos, dados e menos ruído para decidir o próximo passo.**

A IA é tratada como amplificadora de produtividade, não substituta de fundamentos, revisão crítica, testes e responsabilidade técnica.

## 2. Público e objetivos

### 2.1 Público principal

- Pessoas buscando estágio em desenvolvimento de software.
- Pessoas buscando primeira vaga júnior.
- Estudantes de tecnologia decidindo área e stack.
- Pessoas em transição que precisam organizar estudos e portfólio.

### 2.2 Públicos secundários

- Desenvolvedores juniores avaliando especialização.
- Mentores, professores e comunidades que queiram compartilhar uma referência.
- Recrutadores e empresas interessados em entender expectativas de entrada, sem que o site vire portal de vagas.

### 2.3 Objetivos do produto

1. Reduzir confusão na escolha de carreira e stack.
2. Tornar salários e mercado mais interpretáveis.
3. Ajudar o visitante a estudar e executar com foco.
4. Demonstrar, com transparência, o uso técnico de TypeScript, React e GitHub Copilot Pro por Pedro.
5. Criar uma prova pública de qualidade em engenharia de software: código, testes, acessibilidade, documentação e processo.

### 2.4 Indicadores futuros possíveis

Ainda não aprovados para coleta. Se houver analytics, deve ser respeitoso à privacidade e sem coleta desnecessária de dados pessoais.

- Seções mais acessadas por âncora.
- Interações com diagnóstico e comparadores.
- Cliques em fontes e referências.
- Retorno ao plano de ação/checklist.
- Erros de acessibilidade, performance e links quebrados.

## 3. Decisões aprovadas

| Tema | Decisão |
|---|---|
| Nome | **Código Norte** |
| Assinatura | **Carreiras, stacks e salários para quem está começando em desenvolvimento.** |
| Formato | Site informativo interativo, não landing page nem blog |
| Estrutura | Página única longa com navegação por âncoras |
| Referência de formato | Pesquisa Código Fonte TV 2026, apenas como referência estrutural |
| Público principal | Quem busca estágio ou primeira vaga júnior |
| Identidade | Conceito 02, refinamento A “Essencial” como marca principal |
| Linguagem visual | Grade/coordenadas do refinamento B nos gráficos; tom acolhedor do C nos textos |
| Refinamentos visuais | Pedro não pretende fazer novos refinamentos por enquanto |
| Autor | Pedro Conhasca, com logotipo profissional “PC.” em vez de foto |
| Experiência citada | Fundação Municipal de Educação de Niterói pode ser citada nominalmente |
| Domínio principal pretendido | `codigonorte.com.br`, apenas como referência futura |
| Usuário social pretendido | `@codigonortedev`, apenas como referência futura |
| Registro de domínio/contas | **Não registrar por agora**, por se tratar de prova de conceito |
| Profundidade do MVP | Web/full stack e QA completos primeiro; demais áreas com guias sólidos de entrada |
| Arquitetura | Vite + React, TypeScript estrito, dados validados, testes, GitHub Actions e Vercel |
| Referência salarial inicial | Pesquisa Salarial de Programadores 2026 do Código Fonte TV |
| Inventário/modelo/testes | Validados como derivados dos requisitos |
| Marca/analytics | Análise profissional de marca e analytics não serão feitos por agora |

## 4. Estrutura da página única

A página deve concentrar o conteúdo principal em uma única URL longa, com âncoras compartilháveis e navegação fixa.

### 4.1 Abertura

- Nome, assinatura e proposta de valor.
- Explicação honesta do que o site faz e não faz.
- Mapa conceitual: fundamentos → carreira → stack → portfólio → oportunidade.
- Chamadas para diagnóstico e índice.
- Indicação de dados com fonte e IA com critério.

### 4.2 01 — Por onde começar

- Diagnóstico curto por momento, interesse e tipo de empresa.
- Resultado como direção inicial, não teste vocacional definitivo.
- Próximos passos e links internos para seções relevantes.

### 4.3 02 — Carreiras

Áreas previstas:

- Front-end.
- Back-end/full stack.
- QA/testes e automação.
- DevOps/cloud.
- Mobile.
- Dados.
- Segurança.

Para cada carreira, quando houver profundidade suficiente:

- o que o profissional realmente faz;
- subáreas;
- caminhos de entrada para estágio/júnior;
- fundamentos indispensáveis;
- linguagens, frameworks e ferramentas frequentes;
- diferenças por tipo de empresa;
- projetos de portfólio adequados;
- dificuldades, mitos e barreiras;
- progressão salarial;
- fontes e data de atualização.

### 4.4 03 — Stacks

Comparar stacks por contexto, não por ranking absoluto.

Exemplos previstos:

- TypeScript/React/Node.js.
- Java/Spring.
- C#/.NET.
- Python/Django ou FastAPI.
- PHP/Laravel ou Symfony.
- Go.
- Android/Kotlin, iOS/Swift, React Native e Flutter.
- Linux, Docker, Kubernetes, AWS, Azure, GCP, Terraform, CI/CD e observabilidade.
- SQL, Python, BI, engenharia de dados e ciência de dados.
- Fundamentos e ferramentas de segurança conforme subárea.

Critérios de comparação:

- demanda observável;
- curva de aprendizado;
- tipos de empresa;
- faixa salarial disponível;
- ecossistema e comunidade;
- facilidade de entrada;
- manutenção e legado;
- qualidade das fontes.

### 4.5 04 — Tipos de empresa e mercado

Contextos previstos:

- Startups.
- Empresas de produto.
- Grandes empresas.
- Fábricas de software/software houses.
- Consultorias.
- Setor público.
- Trabalho remoto, híbrido e presencial.

A seção deve mostrar como o contexto muda stack, ritmo, processo, especialização, salário e expectativas para iniciantes.

### 4.6 05 — Salários

- Brasil como recorte principal.
- Estados quando houver dados defensáveis.
- Remoto versus local quando a fonte permitir.
- Estágio, júnior, pleno, sênior, especialista e tech lead.
- CLT, PJ e bolsa de estágio separados.
- Fonte, período, amostra, escopo, atualização e limitações.

### 4.7 06 — Como estudar

Técnicas com evidência e aplicação prática:

- recuperação ativa;
- repetição espaçada;
- prática deliberada com feedback;
- interleaving;
- exemplos resolvidos seguidos de autonomia progressiva;
- projetos integradores;
- revisão de erros e diário de aprendizagem;
- crítica a “estilos de aprendizagem” fixos sem evidência suficiente.

### 4.8 07 — Menos ruído

- Comparação com desenvolvedores mais experientes.
- Medo de escolher a stack “errada”.
- Excesso de cursos, roadmaps e tutoriais simultâneos.
- Notícias alarmistas sobre IA.
- Promessas de emprego rápido ou salários irreais.
- Conteúdo orientado a clique, urgência e sensação de atraso.
- Critérios para avaliar fontes.
- Limite de frentes de estudo e período de foco.
- Conversão de consumo em prática e projeto.

Limite editorial: a seção trata de higiene informacional e execução; não diagnostica ansiedade nem substitui cuidado profissional.

### 4.9 08 — IA no desenvolvimento

Fluxo recomendado:

1. Entender o problema e tentar uma abordagem inicial.
2. Usar IA para explicação, alternativas, exemplos e testes.
3. Conferir documentação oficial e fontes primárias.
4. Revisar criticamente segurança, performance e qualidade.
5. Executar testes e validar resultados.
6. Registrar decisões e conseguir explicar o código sem depender da IA.

### 4.10 09 — Plano de ação

- Checklist acionável por momento do visitante.
- Fundamentos, projeto, testes, GitHub, portfólio, currículo e preparação para entrevistas.
- Possibilidade futura de imprimir/exportar checklist.

### 4.11 10 — Metodologia e fontes

- Fontes utilizadas.
- Critérios de recomendação.
- Tratamento e limitações dos dados.
- Diferença entre evidência científica, dado de mercado, experiência pessoal e opinião.
- Data de atualização e histórico relevante de mudanças.

### 4.12 11 — Sobre o projeto e o desenvolvedor

- Objetivo e limites do Código Norte.
- Pedro Conhasca como autor/desenvolvedor.
- Logotipo profissional “PC.” em vez de foto.
- Experiência real na Fundação Municipal de Educação de Niterói.
- Tecnologias e práticas demonstradas no projeto.
- Transparência sobre áreas de experiência direta versus curadoria baseada em fontes.
- Links para GitHub, LinkedIn e portfólio, sem sinalizar busca de emprego.

## 5. Requisitos funcionais

### RF01 — Navegação em página única

- Menu fixo com âncoras para as seções principais.
- Indicador de progresso de leitura.
- Índice rápido no mobile.
- Botão ou link para voltar ao topo.
- Âncoras estáveis e compartilháveis, como `#salarios`, `#como-estudar` e `#ia`.

**Aceite:** o visitante consegue chegar a qualquer seção principal sem trocar de página e compartilhar a âncora correspondente.

### RF02 — Diagnóstico inicial

- Perguntas sobre momento, interesse e tipo de empresa.
- Resultado imediato com direção inicial e próximos passos.
- Linguagem acolhedora e não determinística.
- Estado refletido na URL quando isso não prejudicar privacidade ou simplicidade.

**Aceite:** alterar qualquer resposta atualiza a recomendação sem recarregar a página e sem coletar dados pessoais.

### RF03 — Exploração de carreiras

- Lista ou abas das sete áreas previstas.
- Conteúdo estruturado e comparável entre carreiras.
- Indicação de profundidade e fontes.

**Aceite:** cada carreira publicada informa entrada, fundamentos, ferramentas, contexto de empresa e limitações do conteúdo.

### RF04 — Comparador de stacks

- Comparar duas ou três stacks.
- Filtros por carreira e tipo de empresa quando aplicável.
- Critérios explícitos e fontes.

**Aceite:** nenhuma stack é apresentada como “melhor” sem contexto; trade-offs ficam visíveis.

### RF05 — Explorador salarial

Filtros previstos:

- área;
- stack;
- tipo de empresa;
- estado ou remoto;
- regime de contratação;
- nível de experiência.

**Aceite:** cada valor exibido mostra fonte, período, escopo e limitações; recortes sem dados exibem “dados insuficientes”.

### RF06 — Visualizações de dados

- Gráficos acessíveis com alternativa em tabela ou texto.
- Valores, unidades e período explícitos.
- Sem eixo truncado ou escala enganosa.

**Aceite:** a informação principal do gráfico pode ser compreendida sem depender apenas de cor ou imagem.

### RF07 — Conteúdo de estudos

- Técnicas explicadas com evidência, aplicação e exemplo prático.
- Separação entre evidência, recomendação e experiência pessoal.

**Aceite:** afirmações científicas relevantes possuem referência verificável.

### RF08 — Menos ruído

- Critérios de avaliação de fontes.
- Estratégias de foco e execução.
- Aviso de limite editorial sobre saúde mental.

**Aceite:** a seção não diagnostica, não promete cura e não usa medo como recurso de retenção.

### RF09 — IA no desenvolvimento

- Fluxo prático de uso responsável.
- Exemplos de revisão, testes e documentação.
- Distinção entre assistência de IA e decisão humana.

**Aceite:** o conteúdo reforça fundamentos e validação, sem apresentar IA como substituta de aprendizagem.

### RF10 — Plano de ação/checklist

- Itens marcáveis localmente, sem conta.
- Progresso visível.
- Possibilidade futura de imprimir/exportar.

**Aceite:** marcar itens não envia dados pessoais para servidor.

### RF11 — Metodologia e fontes

- Lista de fontes com links e datas.
- Critérios de inclusão, exclusão e atualização.
- Limitações e conflitos de interesse quando existirem.

**Aceite:** um visitante consegue rastrear a origem de dados e recomendações relevantes.

### RF12 — Sobre o projeto/autor

- Apresentação honesta de Pedro e do processo de construção.
- Links externos apenas para referências, GitHub, LinkedIn e portfólio.
- Logotipo “PC.” recriado como ativo acessível, sem hotlink.

**Aceite:** nenhuma experiência é exagerada e nenhuma área fora da prática direta é apresentada como especialidade pessoal.

## 6. Requisitos de conteúdo e dados

### 6.1 Taxonomia

Separar consistentemente:

- carreira;
- stack;
- senioridade;
- função de liderança;
- tipo de empresa;
- localização/remoto;
- regime de contratação.

Esclarecer que:

- estágio, júnior, pleno e sênior são níveis;
- tech lead é função de liderança;
- especialista é trilha técnica;
- stack não é sinônimo de carreira.

### 6.2 Salários

- Preferir medianas e faixas a falsa precisão.
- Separar bolsa de estágio, salário CLT e remuneração PJ.
- Não extrapolar estado, stack ou nível sem amostra defensável.
- Mostrar “dados insuficientes” quando necessário.
- Registrar fonte, período, amostra, escopo geográfico/profissional e atualização.
- Não misturar fontes incompatíveis em um número sem explicação.

Problema metodológico conhecido: fontes oficiais podem trazer ocupação, estado e remuneração formal, mas raramente identificam stack; pesquisas comunitárias e plataformas podem trazer stack e senioridade, mas têm viés de amostra. A solução prevista é triangular fontes e rotular origem/confiança.

Referência inicial aprovada por Pedro: **Pesquisa Salarial de Programadores 2026 — Código Fonte TV** (`https://pesquisa.codigofonte.com.br/2026`). Na consulta de 9 de dezembro de 2026, a página informava 17.046 participantes, coleta entre 23 de fevereiro e 9 de junho de 2026, formulário aberto e anônimo, respostas autodeclaradas, limpeza/consolidação estatística e viés de amostragem por conveniência. Ela deve ser usada como referência e fonte citada, não como censo nem como única verdade; valores reutilizados precisam de atribuição, período, escopo e limitações.

### 6.3 Evidência e opinião

Rotular claramente:

- evidência científica;
- dado de mercado;
- experiência pessoal de Pedro;
- opinião/recomendação editorial.

### 6.4 Atualização

- Cada conjunto de dados deve ter data de referência e última revisão.
- Dados antigos devem ser sinalizados.
- Correções relevantes devem ser registradas.

## 7. Requisitos não funcionais

### RNF01 — Acessibilidade

- HTML semântico.
- Navegação completa por teclado.
- Foco visível.
- Contraste suficiente.
- Textos alternativos e nomes acessíveis.
- Gráficos com tabela/texto alternativo.
- Respeito a `prefers-reduced-motion`.
- Alvos de toque adequados no mobile.

### RNF02 — Responsividade

- Experiência completa em mobile, tablet e desktop.
- Sem rolagem horizontal indevida.
- Tabelas e comparadores adaptáveis.

### RNF03 — Performance

- Carregamento rápido em conexões móveis comuns.
- Imagens e fontes otimizadas.
- JavaScript apenas onde agrega interação.
- Medição com Lighthouse/Web Vitals antes da publicação.

### RNF04 — Privacidade

- Sem coleta de dados pessoais na primeira versão, salvo decisão futura explícita.
- Diagnóstico e checklist funcionam localmente.
- Analytics, se existir, deve ser mínimo e respeitoso.

### RNF05 — SEO e compartilhamento

- Título, descrição, Open Graph e imagem social.
- Âncoras de seção compartilháveis.
- Conteúdo principal indexável.
- URLs canônicas quando o domínio estiver definido.

### RNF06 — Segurança e confiabilidade

- Dependências atualizadas e auditadas.
- Sem segredos no repositório.
- Links externos verificados.
- Cabeçalhos de segurança adequados ao deploy.

### RNF07 — Manutenibilidade

- Componentes reutilizáveis.
- Conteúdo e dados estruturados e validados.
- Testes automatizados.
- Lint e checagem de tipos no CI.
- Documentação de decisões técnicas.

## 8. Identidade visual e tom

### 8.1 Marca

- Símbolo original: letra “N” como caminho do ponto inicial até seta para o norte.
- Refinamento A “Essencial” como marca principal.
- Evitar clichê `</>`, placas de trânsito e símbolos copiados.
- Versões para fundo escuro, fundo claro, monocromática, favicon e avatar.

### 8.2 Paleta inicial

- Azul Norte: `#0B1F3A`.
- Verde Direção: `#00A887`.
- Lima Progresso: `#B7E33C`.
- Papel: `#F6F8F5`.

### 8.3 Linguagem gráfica

- Grade técnica, coordenadas, nós e linhas de progresso em gráficos e seções técnicas.
- Tipografia principal humanista e legível.
- Tipografia monoespaçada para coordenadas, metadados, código e rótulos técnicos.

### 8.4 Tom de voz

- Acolhedor, direto e tecnicamente responsável.
- Sem guru, alarmismo, promessa milagrosa ou vergonha por estar começando.
- Trade-offs explícitos.
- Incerteza admitida quando os dados não sustentam conclusão forte.

## 9. Arquitetura técnica aprovada

Aprovada por Pedro em 9 de dezembro de 2026, após comparativo com Next.js. A escolha prioriza simplicidade, foco em conteúdo e velocidade de entrega de um produto bom, em vez de complexidade de framework.

- Vite.
- React.
- TypeScript em modo estrito.
- Conteúdo em MDX ou arquivos estruturados no repositório.
- Dados estruturados validados por schema, por exemplo Zod.
- Componentes acessíveis e reutilizáveis.
- Vitest e Testing Library.
- Playwright para fluxos críticos.
- ESLint e checagem de tipos.
- GitHub Actions para CI.
- Vercel para deploy estático.
- Repositório público no GitHub.
- Metadados, Open Graph, `robots.txt` e sitemap configurados explicitamente, já que Vite não fornece as convenções de SEO do Next.js.

### 9.1 Prova de uso do GitHub Copilot Pro

O uso deve ser demonstrável por artefatos do processo, não apenas por selo:

- instruções do Copilot no repositório;
- issues bem descritas;
- branches e pull requests;
- revisão humana;
- testes;
- decisões técnicas documentadas;
- registros sanitizados de prompts/processo quando apropriado;
- distinção clara entre assistência de IA e decisões de Pedro.

## 10. MVP aprovado

Profundidade aprovada por Pedro em 9 de dezembro de 2026.

### 10.1 Incluir

- Abertura e diagnóstico inicial.
- Sete carreiras apresentadas, com profundidades diferentes.
- Conteúdo completo primeiro para web/full stack e QA, por aderência à experiência direta de Pedro.
- Guias sólidos de entrada para DevOps, mobile, dados e segurança.
- Comparador inicial de stacks.
- Salários do Brasil e estados apenas com dados defensáveis.
- Como estudar, menos ruído e IA.
- Plano de ação/checklist.
- Metodologia/fontes.
- Sobre o projeto/autor.
- Acessibilidade, responsividade, testes e CI.

### 10.2 Fora do MVP

- Contas de usuário.
- Comentários.
- Newsletter.
- Coleta comunitária de salários.
- Calculadora CLT versus PJ.
- Mapa interativo completo do Brasil.
- Versão em inglês.
- Personalização persistente entre dispositivos.

### 10.3 Evoluções possíveis

- Mapa salarial interativo.
- Histórico de tendências.
- Ajuste por custo de vida regional.
- Calculadora CLT versus PJ.
- Indicadores remoto/híbrido/presencial.
- Alertas de dados desatualizados.
- Dados comunitários anonimizados com moderação e validação.
- Gerador de plano semanal de estudos.
- Checklist imprimível/exportável.
- Favoritos/lista de leitura.
- Modo escuro.
- Analytics respeitoso à privacidade.
- Versão em inglês.

## 11. Critérios gerais de aceite do MVP

- [ ] Página única publicada com todas as seções aprovadas.
- [ ] Diagnóstico funciona sem coleta de dados pessoais.
- [ ] Carreiras e stacks apresentam trade-offs e fontes.
- [ ] Nenhum salário aparece sem fonte, período e limitações.
- [ ] Recortes insuficientes são explicitados.
- [ ] Conteúdo de estudos separa evidência, experiência e opinião.
- [ ] Seção de IA reforça fundamentos, revisão e testes.
- [ ] Sobre o autor é honesto e não sinaliza busca de emprego.
- [ ] Navegação por teclado e leitura em mobile funcionam.
- [ ] Gráficos possuem alternativa textual ou tabular.
- [ ] Testes unitários/componentes e fluxos críticos passam no CI.
- [ ] Lint e TypeScript estrito passam sem erros.
- [ ] Performance e acessibilidade são medidas antes da publicação.
- [ ] Repositório público documenta processo, decisões e uso do Copilot.
- [ ] Deploy na Vercel corresponde ao commit aprovado.

## 12. Riscos e cuidados

| Risco | Mitigação |
|---|---|
| Dados salariais fracos ou enviesados | Triangulação, faixas, rótulos de confiança e “dados insuficientes” |
| Parecer curso/landing page | Tom informativo, sem promessa comercial e sem captura agressiva |
| Exagerar autoridade de Pedro | Separar experiência direta de curadoria e opinião |
| Confusão de marca fora do Brasil | Identidade própria, domínio brasileiro e usuário `@codigonortedev` |
| Conteúdo ficar desatualizado | Datas, revisão periódica e alertas de obsolescência |
| Página longa ficar pesada | Performance, navegação por âncoras, índice e carregamento progressivo |
| IA gerar código ou texto sem revisão | Testes, fontes primárias, revisão humana e decisões registradas |
| Acessibilidade ser tratada no fim | Critérios desde componentes, conteúdo e gráficos |

## 13. Pendências e decisões futuras

Decisões encerradas em 9 de dezembro de 2026:

- Não registrar domínios por agora, por se tratar de prova de conceito.
- Não criar contas sociais por agora.
- Não fazer análise profissional de marca por agora.
- Não implementar analytics por agora.
- Profundidade do MVP aprovada.
- Arquitetura técnica aprovada.
- Pesquisa Salarial de Programadores 2026 do Código Fonte TV aprovada como referência salarial inicial.
- Inventário de conteúdo, modelo de dados e estratégia de testes validados como derivados dos requisitos.

Pendências restantes:

1. Detalhar metodologia de uso/triangulação da referência salarial e eventuais fontes complementares.
2. Criar inventário detalhado de conteúdo e schemas.
3. Criar repositório GitHub e estrutura inicial quando Pedro autorizar a implementação.
4. Recriar o logotipo “PC.” como ativo acessível.
5. Reavaliar domínio, contas, marca e analytics apenas se o projeto deixar de ser apenas prova de conceito.

## 14. Artefatos já criados

- Conceitos iniciais de logotipo: `conceitos-logotipo.html`.
- Identidade do conceito 02: `logo/identidade-conceito-02.html`.
- Refinamentos A/B/C: `logo/refinamentos-identidade.html`.
- Guia final de identidade: `logo/identidade-final.html`.
- Símbolos SVG, favicon, avatar e banner social em `logo/`.
- Componente React/TypeScript do logotipo: `logo/CodigoNorteLogo.tsx`.
- Tokens CSS: `logo/tokens.css`.
- Protótipo da abertura: `prototipo-abertura.html`.

## 15. Histórico de decisões

- O projeto começou como ideia de landing page, depois foi corrigido para não ser landing page nem blog.
- Nomes anteriores avaliados: Dev Track, Rota do Dev e Rota Developer.
- Em 9 de dezembro de 2026, Pedro adotou **Código Norte**.
- Pedro aprovou a estrutura em página única.
- Pedro escolheu o conceito 02 de logotipo e aprovou a combinação A + elementos do B + tom do C.
- Pedro gostou da identidade e da estruturação de conteúdos do protótipo e não pretende refinamentos visuais por enquanto.
