# Código Norte — Guia de desenvolvimento com GitHub Copilot Pro no VS Code

**Data:** 9 de dezembro de 2026  
**Repositório:** https://github.com/pedroconhasca09/codigo-norte  
**Ponto de partida:** repositório público já criado no GitHub, com branch `main`, README inicial e `.gitignore` Node.  
**Objetivo:** clonar o repositório, incorporar os documentos aprovados e desenvolver o Código Norte com o Copilot Pro de forma automatizada, supervisionada e verificável.

> Este guia substitui o fluxo anterior de criar a pasta e o repositório localmente. Agora o GitHub já é a origem do projeto: você clona, trabalha em branches e envia pull requests.

---

## 1. Resultado esperado deste guia

Ao seguir este guia, você terá:

1. O repositório clonado e aberto no VS Code.
2. Os documentos do projeto versionados em `docs/`.
3. As instruções permanentes do Copilot em `.github/muse-instructions.md`.
4. Uma fundação Vite + React + TypeScript estrito funcionando.
5. Lint, typecheck, testes e build executáveis localmente e no GitHub Actions.
6. Um fluxo repetível por issue, branch, revisão de diff, testes e pull request.
7. Um Preview 0.1 na Vercel após abertura, diagnóstico e índice.
8. Evidências reais do uso técnico do Copilot Pro: instruções, issues, PRs, testes, decisões e correções.

A regra central continua sendo:

> **O Copilot acelera a implementação; Pedro define o problema, revisa o diff, valida os dados e decide o merge.**

---

## 2. Decisões que o Copilot não deve reabrir sem autorização

Antes de pedir código, deixe estas decisões claras para você e para o Copilot:

- Site informativo público em **página única**, com navegação por âncoras.
- Não é landing page comercial, blog, curso, banco de vagas ou promessa de emprego.
- Público principal: pessoas buscando estágio ou primeira vaga júnior em desenvolvimento.
- Stack: **Vite + React + TypeScript estrito + CSS Modules + npm**.
- Testes: **Vitest + Testing Library** e **Playwright** para fluxos críticos.
- Qualidade: ESLint, typecheck, GitHub Actions e revisão manual.
- Deploy: Vercel, com Preview 0.1 após abertura, diagnóstico e índice.
- Conteúdo e dados inicialmente em TypeScript estruturado e validado.
- Sem Next.js, backend, banco de dados, autenticação, CMS, analytics ou MDX no início.
- Sem registro de domínio, contas sociais ou análise profissional de marca por agora.
- Web/full stack e QA/testes terão profundidade completa no MVP; DevOps, mobile, dados e segurança terão guias sólidos de entrada.
- Nenhum salário será publicado sem fonte, período, escopo, métrica, amostra quando houver e limitações.
- A identidade aprovada é o conceito “N de nós e caminho”, refinamento A “Essencial”, com grade/coordenadas nos gráficos e tom acolhedor nos textos.
- O protótipo HTML é referência visual e estrutural, não código final para copiar sem adaptação.

Se o Copilot sugerir mudar uma dessas decisões, ele deve parar, explicar o trade-off e aguardar sua autorização.

---

## 3. Pré-requisitos

Instale ou confirme:

- Visual Studio Code atualizado.
- Extensões **GitHub Copilot** e **GitHub Copilot Chat**, quando o VS Code as apresentar separadamente.
- Login no VS Code com a mesma conta GitHub que possui o Copilot Pro e o repositório.
- Git instalado e configurado com seu nome e e-mail.
- Node.js em versão LTS.
- npm, normalmente instalado junto com o Node.js.
- Uma pasta local para projetos, por exemplo `Projetos` ou `dev`.

Confira no terminal:

```bash
git --version
node --version
npm --version
code --version
```

Se `code` não for reconhecido, você ainda pode clonar pelo terminal e depois usar **File > Open Folder** no VS Code.

Não coloque senha, token ou chave de API no chat do Copilot, no código ou em arquivos do repositório.

---

## 4. Clonar o repositório e abrir no VS Code

No terminal, entre na pasta onde guarda seus projetos e clone:

```bash
git clone https://github.com/pedroconhasca09/codigo-norte.git
cd codigo-norte
code .
```

Se você usa SSH e sua chave já está configurada no GitHub, a alternativa é:

```bash
git clone git@github.com:pedroconhasca09/codigo-norte.git
cd codigo-norte
code .
```

Use apenas um dos dois comandos de clone.

Quando o VS Code perguntar se confia nos autores da pasta, confirme somente porque é o seu próprio repositório recém-clonado.

No terminal integrado do VS Code, confirme:

```bash
git status
git branch --show-current
git remote -v
```

O esperado é:

- branch atual: `main`;
- `origin` apontando para `pedroconhasca09/codigo-norte`;
- nenhum arquivo modificado antes de começar.

---

## 5. Primeiro PR: documentos e instruções do Copilot

Antes de gerar a aplicação, coloque a base documental na `main`. Isso permite que o Copilot trabalhe a partir das decisões aprovadas desde a primeira implementação.

### 5.1 Criar a branch de documentação

```bash
git switch main
git pull
git switch -c docs/base-do-projeto
```

Se sua versão do Git não aceitar `git switch`, use:

```bash
git checkout main
git pull
git checkout -b docs/base-do-projeto
```

### 5.2 Extrair o pacote de documentos

Extraia `codigo-norte-documentos-para-repositorio.zip` **na raiz do repositório clonado**, de modo que a estrutura fique assim:

```text
codigo-norte/
├─ .github/
│  └─ muse-instructions.md
├─ docs/
│  ├─ REQUISITOS.md
│  ├─ COMPARATIVO-ARQUITETURA.md
│  ├─ PLANO-IMPLEMENTACAO.md
│  ├─ REVISAO-PLANO.md
│  ├─ INVENTARIO-CONTEUDO.md
│  ├─ METODOLOGIA-SALARIAL.md
│  ├─ PENDENCIAS.md
│  ├─ GUIA-COPILOT-VSCODE.md
│  ├─ prototipo-abertura.html
│  └─ identidade/
│     ├─ CodigoNorteLogo.tsx
│     ├─ avatar.svg
│     ├─ banner-social.svg
│     ├─ favicon.svg
│     ├─ simbolo-fundo-claro.svg
│     ├─ simbolo-fundo-escuro.svg
│     ├─ simbolo-monocromatico.svg
│     ├─ tokens.css
│     └─ arquivos HTML de referência da identidade
├─ .gitignore
└─ README.md
```

Cuidados:

- Não crie uma pasta extra chamada `codigo-norte` dentro do repositório.
- Não substitua o README inicial ainda; ele será melhorado no PR de fundação.
- Não apague o `.gitignore` criado pelo GitHub.
- O arquivo importante para o Copilot é `.github/muse-instructions.md`.
- `docs/prototipo-abertura.html` é referência; ele não deve ser publicado como página final.
- Os arquivos em `docs/identidade/` são a fonte aprovada. Durante a implementação, os ativos usados pela aplicação poderão ser adaptados para `src/assets/brand/`, `src/components/brand/` ou `public/`, conforme a função.

### 5.3 Revisar o que entrou

```bash
git status --short
git diff --stat
```

Abra e confira rapidamente:

- `.github/muse-instructions.md`;
- `docs/REQUISITOS.md`;
- `docs/PLANO-IMPLEMENTACAO.md`;
- `docs/INVENTARIO-CONTEUDO.md`;
- `docs/METODOLOGIA-SALARIAL.md`.

O arquivo `docs/PENDENCIAS.md` pode conter trechos históricos anteriores a algumas decisões finais. Em caso de conflito, prevalecem as decisões registradas em `REQUISITOS.md`, `PLANO-IMPLEMENTACAO.md`, `REVISAO-PLANO.md` e nas instruções do Copilot. Se encontrar uma pendência já resolvida, registre a correção em um PR de documentação em vez de deixar o Copilot decidir sozinho.

### 5.4 Commit, push e pull request

```bash
git add .github docs
git commit -m "docs: adicionar base documental e instruções do Copilot"
git push -u origin docs/base-do-projeto
```

Abra o pull request no GitHub com um título como:

```text
docs: adicionar base documental do Código Norte
```

Descrição sugerida:

```markdown
## O que mudou

- Adiciona requisitos, arquitetura, plano, inventário, metodologia salarial e pendências.
- Adiciona identidade visual e protótipo de abertura como referências.
- Adiciona instruções permanentes para o GitHub Copilot.

## Por quê

Estabelecer a fonte de verdade do projeto antes da implementação, para que código, conteúdo e uso de IA sigam as decisões aprovadas.

## Como revisar

- Confirmar a estrutura em `docs/`.
- Confirmar `.github/muse-instructions.md`.
- Verificar se nenhum segredo ou dado pessoal foi incluído.
```

Revise a lista de arquivos no GitHub e faça o merge. Depois, atualize sua cópia local:

```bash
git switch main
git pull
```

---

## 6. Como usar os modos do Copilot neste projeto

Os nomes e a posição dos controles podem mudar conforme a versão do VS Code. Use a função, não apenas o rótulo visual:

### Ask ou conversa comum

Use para entender, comparar e revisar sem alterar arquivos:

- “Explique este erro.”
- “Quais arquivos seriam afetados?”
- “Revise este componente quanto à acessibilidade.”
- “Compare estas duas abordagens sem implementar.”

### Plan, quando disponível

Use antes de tarefas médias ou grandes para obter um plano, lista de arquivos, riscos e critérios de verificação. Aprove ou corrija o plano antes de autorizar a implementação.

### Agent

Use para implementar uma issue bem delimitada. O Agent pode pesquisar o workspace, editar vários arquivos e executar comandos com sua permissão. Por isso:

- trabalhe sempre em uma branch;
- aprove comandos de terminal um a um, principalmente instalação, remoção e comandos destrutivos;
- acompanhe os arquivos alterados;
- interrompa se ele sair do escopo;
- revise o diff completo antes do commit.

### Edit ou chat inline

Use para alterações pequenas e localizadas em um arquivo ou trecho selecionado.

### Autocomplete

Use como apoio enquanto escreve. Não aceite uma sugestão longa sem entender o comportamento, os tipos e os efeitos colaterais.

### Contexto

As instruções em `.github/muse-instructions.md` fornecem contexto permanente do repositório. Mesmo assim, em tarefas importantes, referencie explicitamente os documentos relevantes no prompt ou adicione-os como contexto no chat. Instrução permanente não substitui issue clara, testes nem revisão.

---

## 7. Criar as primeiras issues no GitHub

Crie issues pequenas a partir do backlog aprovado. Para começar, crie pelo menos estas:

1. `chore: inicializar fundação Vite, React e TypeScript`
2. `feat: criar tokens visuais, logo e layout base`
3. `feat: implementar header, progresso de leitura e navegação por âncoras`
4. `feat: implementar hero e mapa conceitual`
5. `feat: implementar diagnóstico inicial`
6. `deploy: publicar Preview 0.1 na Vercel`

Depois do Preview 0.1, crie as issues de schemas, carreiras, stacks, salários, estudos, checklist, sobre, acessibilidade e publicação do MVP conforme `docs/PLANO-IMPLEMENTACAO.md`.

### Modelo de issue

```markdown
## Objetivo

[Resultado observável para o visitante ou para o projeto.]

## Contexto

[Documentos e seções relevantes.]

## Escopo

- [Item incluído]
- [Item incluído]

## Fora de escopo

- [Item que não deve ser feito nesta issue]

## Critérios de aceite

- [ ] [Comportamento verificável]
- [ ] [Acessibilidade/responsividade, quando houver UI]
- [ ] [Teste relevante]
- [ ] `npm run lint` passa
- [ ] `npm run typecheck` passa
- [ ] `npm run test` passa
- [ ] `npm run build` passa

## Como testar manualmente

1. [Passo]
2. [Resultado esperado]
```

Uma boa issue deve caber em um PR revisável. Se o Copilot precisar alterar muitas áreas sem relação direta, divida a issue.

---

## 8. Segundo PR: fundação Vite + React + TypeScript

### 8.1 Criar a branch

```bash
git switch main
git pull
git switch -c chore/fundacao-vite-react
```

### 8.2 Primeiro peça um plano, sem editar

Abra o Copilot Chat, use o modo de planejamento se estiver disponível ou o modo Ask, e envie:

```text
Analise este repositório antes de alterar qualquer arquivo.

Leia:
- .github/muse-instructions.md
- docs/REQUISITOS.md
- docs/PLANO-IMPLEMENTACAO.md
- docs/REVISAO-PLANO.md
- docs/INVENTARIO-CONTEUDO.md
- README.md
- .gitignore

Objetivo da próxima issue: inicializar a fundação do Código Norte com Vite, React, TypeScript estrito, CSS Modules e npm, preservando docs/, .github/, README.md e .gitignore.

Responda somente com:
1. estado atual do repositório;
2. arquivos que pretende criar ou alterar;
3. dependências de produção e desenvolvimento, com justificativa de cada uma;
4. comandos que pretende executar;
5. riscos de sobrescrita;
6. como verificará lint, typecheck, testes e build;
7. dúvidas que realmente bloqueiam a implementação.

Não edite arquivos, não instale dependências e não mude decisões aprovadas.
```

Revise o plano. Rejeite dependências sem justificativa e qualquer proposta de Next.js, backend, analytics, CMS ou MDX.

### 8.3 Autorizar a implementação da fundação

Depois de aprovar o plano, use o modo Agent e envie:

```text
Implemente somente a issue “chore: inicializar fundação Vite, React e TypeScript”, seguindo o plano aprovado e os documentos do repositório.

Contexto obrigatório:
- Código Norte é um site informativo em página única para quem busca estágio ou primeira vaga júnior.
- Stack aprovada: Vite + React + TypeScript estrito + CSS Modules + npm.
- Sem Next.js, backend, banco, autenticação, CMS, analytics, MDX ou coleta de dados pessoais.
- Acessibilidade e testes desde o início.
- docs/ e .github/ devem ser preservados.
- README.md e .gitignore existentes devem ser evoluídos, não descartados sem necessidade.

Entregas desta issue:
1. Inicializar Vite + React + TypeScript na raiz atual do repositório, sem criar uma subpasta de aplicação e sem apagar documentos.
2. Fixar a versão LTS do Node usada no projeto de forma documentada, por exemplo com .nvmrc e/ou engines, sem inventar uma versão incompatível com o ambiente.
3. Configurar TypeScript estrito e scripts dev, build, preview, lint, typecheck e test. Inclua test:watch se fizer sentido.
4. Configurar ESLint para React e TypeScript.
5. Configurar Vitest, Testing Library e ambiente DOM apropriado, com pelo menos um teste smoke significativo do layout inicial.
6. Criar a estrutura inicial de pastas prevista no plano, sem criar dezenas de arquivos vazios.
7. Adaptar os tokens da identidade aprovada para a aplicação e criar um layout mínimo semântico com header, main e footer.
8. Adaptar o logotipo aprovado como componente acessível, sem hotlink e sem distorcer a marca.
9. Configurar favicon e metadados básicos coerentes com uma prova de conceito, sem inventar domínio ou URL de produção.
10. Melhorar o README com visão, assinatura, stack, pré-requisitos, como rodar, como testar, estrutura, documentos e status de prova de conceito.
11. Garantir que node_modules, dist, cobertura, relatórios de teste e arquivos locais estejam ignorados pelo Git quando apropriado.
12. Adicionar GitHub Actions para instalar dependências com npm ci e executar lint, typecheck, test e build em push e pull request.
13. Executar lint, typecheck, test e build; corrigir os erros causados por esta issue.

Regras de execução:
- Antes de instalar qualquer dependência, mostre o comando e a justificativa.
- Não use comandos destrutivos.
- Não altere documentos aprovados para acomodar o código.
- Não invente conteúdo salarial, fonte, domínio, métrica ou funcionalidade.
- Não implemente ainda hero completo, diagnóstico, carreiras, stacks ou salários.
- Faça mudanças focadas e explique o diff ao final.
- Se houver conflito ou ambiguidade relevante, pare e pergunte.

Ao final, apresente:
- arquivos criados e alterados;
- dependências adicionadas e motivo;
- comandos executados e resultados;
- como rodar e testar manualmente;
- riscos ou pendências restantes.
```

### 8.4 Acompanhar o Agent

Durante a execução:

- Leia cada comando antes de aprovar.
- Confira se ele está trabalhando na raiz correta.
- Não aprove remoção recursiva, reset do Git ou sobrescrita ampla.
- Se o scaffold perguntar sobre arquivos existentes, pare e verifique o que seria substituído.
- Se ele criar uma subpasta como `codigo-norte/codigo-norte`, interrompa e corrija a direção.
- Se ele adicionar uma dependência inesperada, peça justificativa ou remoção.

### 8.5 Verificar você mesmo

Não confie apenas no resumo do Copilot. Execute:

```bash
npm install
npm run lint
npm run typecheck
npm run test
npm run build
npm run dev
```

Abra o endereço local exibido pelo Vite e confira:

- página carrega sem erro no console;
- header, main e footer existem;
- logotipo aparece corretamente;
- navegação por teclado mostra foco visível;
- layout não quebra em largura mobile;
- título e favicon estão coerentes;
- nenhum texto promete emprego ou salário.

Pare o servidor com `Ctrl+C` quando terminar.

### 8.6 Revisar o diff

```bash
git status --short
git diff --stat
git diff
```

Para arquivos novos, o `git diff` comum pode não mostrar o conteúdo. Revise-os no painel Source Control do VS Code.

Checklist:

- [ ] `docs/` e `.github/muse-instructions.md` foram preservados.
- [ ] Não há segredo, token ou dado pessoal.
- [ ] `node_modules/` e `dist/` não serão commitados.
- [ ] `package-lock.json` foi gerado e deve ser versionado.
- [ ] Scripts do `package.json` fazem o que os nomes prometem.
- [ ] TypeScript está realmente em modo estrito.
- [ ] O teste smoke verifica comportamento real, não apenas `expect(true)`.
- [ ] O README não exagera o estado do projeto.
- [ ] O workflow do GitHub Actions usa `npm ci`.
- [ ] Você consegue explicar a função dos arquivos principais.

### 8.7 Commit, push e PR

```bash
git add .
git status
git commit -m "chore: inicializar fundação Vite React TypeScript"
git push -u origin chore/fundacao-vite-react
```

Abra o PR, aguarde o GitHub Actions e só faça merge com os checks verdes. Se um check falhar, corrija na mesma branch; não desative o check para “passar”.

---

## 9. Fluxo repetível para cada issue

Use este ciclo para todas as próximas entregas:

### 9.1 Preparar

```bash
git switch main
git pull
git switch -c feat/nome-curto-da-issue
```

Exemplos:

- `feat/header-navegacao`
- `feat/hero-mapa-conceitual`
- `feat/diagnostico-inicial`
- `data/schemas-conteudo`
- `content/carreira-qa`
- `fix/foco-menu-mobile`

### 9.2 Pedir plano quando houver risco

Peça plano antes de implementar quando a issue envolver:

- nova dependência;
- modelo de dados;
- conteúdo salarial;
- interação complexa;
- mudança em vários componentes;
- acessibilidade de gráfico, filtro ou comparador;
- qualquer decisão ainda não registrada.

### 9.3 Prompt padrão de implementação

```text
Implemente somente esta issue:

[cole título, objetivo, escopo, fora de escopo e critérios de aceite]

Antes de codificar, leia:
- .github/muse-instructions.md
- docs/REQUISITOS.md
- docs/INVENTARIO-CONTEUDO.md
- docs/PLANO-IMPLEMENTACAO.md
[adicione docs/METODOLOGIA-SALARIAL.md se houver salário ou dado de mercado]
[adicione os arquivos de código diretamente relacionados]

Regras:
- Faça a menor mudança completa que satisfaça os critérios de aceite.
- Não altere decisões aprovadas nem documentos de referência sem minha autorização.
- Não adicione dependência sem justificar antes.
- Não invente dado, fonte, salário, experiência ou resultado.
- Use HTML semântico, foco visível, navegação por teclado, contraste suficiente e textos alternativos.
- Respeite prefers-reduced-motion quando houver animação.
- Adicione ou atualize testes proporcionais ao risco.
- Rode lint, typecheck, test e build. Rode também o teste E2E relacionado, se existir.
- Se encontrar ambiguidade relevante, pare e pergunte antes de decidir por mim.

Ao final, resuma:
1. o que mudou e por quê;
2. arquivos alterados;
3. testes executados e resultados;
4. como testar manualmente;
5. limitações ou pendências.
```

### 9.4 Revisar como dono do produto e do código

Pergunte a si mesmo:

- O resultado resolve a issue ou apenas parece pronto?
- O texto está claro para quem está começando?
- Alguma afirmação precisa de fonte?
- O componente funciona com teclado e em mobile?
- O teste falharia se o comportamento quebrasse?
- Há código duplicado ou abstração prematura?
- Eu consigo explicar esta implementação em uma entrevista?

Se não conseguir explicar, peça ao Copilot:

```text
Explique o diff desta branch como se eu fosse defender o projeto em uma entrevista técnica. Para cada arquivo importante, diga a responsabilidade, as decisões tomadas, os trade-offs e o que poderia quebrar. Não altere arquivos.
```

### 9.5 Revisão independente no Copilot

Em uma nova conversa, sem pedir implementação, use:

```text
Faça code review das alterações atuais desta branch em relação à main. Não edite arquivos.

Procure, nesta ordem:
1. bugs e regressões;
2. violações dos documentos em docs/;
3. problemas de acessibilidade e responsividade;
4. dados ou afirmações sem fonte;
5. testes ausentes ou fracos;
6. complexidade e dependências desnecessárias;
7. problemas de segurança ou privacidade.

Para cada achado, informe arquivo, trecho, impacto, evidência e correção sugerida. Separe bloqueadores, melhorias importantes e sugestões opcionais. Se não encontrar problema em uma categoria, diga isso explicitamente.
```

Trate a revisão como uma segunda opinião, não como verdade automática. Confirme cada achado no código.

### 9.6 Commit e PR

Faça commits pequenos e descritivos:

```bash
git add .
git status
git commit -m "feat: implementar diagnóstico inicial"
git push -u origin feat/diagnostico-inicial
```

No PR, registre:

```markdown
## O que mudou

## Por quê

## Como testar

## Evidências

- [ ] lint
- [ ] typecheck
- [ ] testes
- [ ] build
- [ ] teste manual desktop
- [ ] teste manual mobile
- [ ] navegação por teclado

## Decisões e limitações
```

Use `Closes #NUMERO` na descrição quando o PR concluir uma issue.

---

## 10. Ordem de construção recomendada

### Etapa A — Base pública

1. Documentos e instruções do Copilot.
2. Fundação Vite/React/TypeScript.
3. CI no GitHub Actions.
4. Tokens, logo e layout base.
5. Header fixo, progresso de leitura e navegação por âncoras.

**Gate:** aplicação abre, testes passam e o repositório explica o projeto.

### Etapa B — Abertura e Preview 0.1

1. Hero baseado no protótipo aprovado.
2. Mapa conceitual em SVG acessível.
3. Índice da página única.
4. Diagnóstico inicial por momento, interesse e tipo de empresa.
5. Resultado com direção inicial e próximos passos, sem cadastro e sem coleta de dados.
6. Testes de componente e fluxo crítico.
7. Deploy Preview 0.1 na Vercel.

**Gate:** visitante entende a proposta rapidamente, conclui o diagnóstico e acessa uma URL de preview correspondente ao commit aprovado.

### Etapa C — Carreiras e stacks

1. Schemas de fontes, carreiras e stacks.
2. Dados validados em teste/build.
3. Carreira web/full stack completa.
4. Carreira QA/testes e automação completa.
5. Guias de entrada de DevOps, mobile, dados e segurança.
6. Tipos de empresa e contexto de mercado.
7. Comparador de stacks com trade-offs, sem ranking absoluto.

**Gate:** nenhuma recomendação aparece como “melhor stack” universal e cada afirmação relevante tem fonte ou é identificada como orientação/experiência.

### Etapa D — Salários

1. Revisar `docs/METODOLOGIA-SALARIAL.md` antes de extrair números.
2. Criar schema salarial com fonte obrigatória.
3. Registrar fonte, período, escopo, métrica, amostra e limitações.
4. Separar estágio, júnior, pleno, sênior, especialista e tech lead quando a fonte permitir.
5. Separar bolsa de estágio, CLT e PJ quando a fonte permitir.
6. Mostrar estado/remoto somente com contexto e amostra defensáveis.
7. Exibir “dados insuficientes” em vez de extrapolar.
8. Criar visualização com tabela ou texto alternativo acessível.

**Gate:** cada número pode ser rastreado até a fonte e nenhuma média geral é apresentada como salário júnior.

### Etapa E — Estudos, menos ruído e IA

1. Técnicas de estudo com referências.
2. Filtragem de informação e redução de ansiedade sem promessas terapêuticas.
3. Fluxo de uso de IA com fundamentos, documentação, revisão e testes.
4. Separação explícita entre evidência, experiência pessoal e opinião.

**Gate:** o conteúdo ajuda a executar um plano sem alarmismo nem promessa milagrosa.

### Etapa F — Plano de ação e sobre

1. Checklist local marcável, sem envio de dados.
2. Metodologia e fontes.
3. Sobre o projeto e o desenvolvedor.
4. Logotipo pessoal “PC.” recriado como ativo acessível, sem hotlink.
5. Experiência real de Pedro, sem exageros e sem sinalizar busca de emprego.
6. Links para GitHub, LinkedIn e portfólio.

**Gate:** a página conta uma história completa, do diagnóstico ao plano de ação.

### Etapa G — Qualidade e publicação da prova de conceito

1. Playwright nos fluxos críticos.
2. Auditoria de teclado, foco, contraste e gráficos.
3. Teste mobile e desktop.
4. Lighthouse/Web Vitals.
5. Verificação de links externos.
6. Revisão editorial e de fontes.
7. Deploy de produção na Vercel.
8. README atualizado com URL pública, decisões, aprendizados e limitações.

**Gate:** build publicado corresponde ao commit aprovado e os critérios de aceite do MVP foram verificados.

---

## 11. Prompts específicos úteis

### 11.1 Converter uma seção do protótipo

```text
Converta somente a seção [nome] de docs/prototipo-abertura.html para React e TypeScript, seguindo a identidade e os documentos aprovados.

O protótipo é referência visual e estrutural, não código final. Reescreva com componentes pequenos, HTML semântico, CSS Modules e tokens existentes. Preserve a hierarquia visual aprovada, mas corrija problemas de acessibilidade, responsividade e manutenção.

Não implemente outras seções. Adicione testes proporcionais, rode lint, typecheck, test e build e explique as diferenças relevantes em relação ao protótipo.
```

### 11.2 Criar ou revisar conteúdo

```text
Revise o conteúdo da seção [nome] usando docs/REQUISITOS.md e docs/INVENTARIO-CONTEUDO.md.

Verifique:
- clareza para quem busca estágio ou vaga júnior;
- tom acolhedor, direto e sem promessa de emprego ou salário;
- separação entre evidência, dado de mercado, experiência e opinião;
- afirmações que precisam de fonte;
- trade-offs omitidos;
- termos técnicos que precisam de explicação;
- chamadas para ação realistas.

Primeiro liste os problemas e as fontes necessárias. Não invente dados nem reescreva tudo sem minha aprovação.
```

### 11.3 Trabalhar com dados salariais

```text
Antes de alterar código ou dados salariais, leia docs/METODOLOGIA-SALARIAL.md e docs/REQUISITOS.md.

Para cada número proposto, apresente:
- fonte e URL;
- período de coleta;
- escopo geográfico e profissional;
- nível e tipo de contrato;
- métrica usada;
- tamanho da amostra, se disponível;
- limitações e viés;
- texto exato que será exibido ao visitante.

Não extrapole recortes que a fonte não sustenta. Se não houver base defensável, proponha “dados insuficientes”. Aguarde minha aprovação antes de inserir qualquer valor na interface.
```

### 11.4 Corrigir um erro

```text
Investigue este erro antes de propor correção:

[cole a mensagem completa, comando executado e contexto]

Identifique a causa raiz com evidências dos arquivos e da saída do terminal. Liste hipóteses descartadas, a menor correção possível e os testes que provam a correção. Não desative lint, typecheck ou teste para esconder o problema. Não altere arquivos até eu aprovar a abordagem, salvo se a correção for trivial e estiver totalmente dentro da issue atual.
```

### 11.5 Auditoria de acessibilidade

```text
Audite [componente/seção] quanto à acessibilidade. Não edite arquivos nesta primeira etapa.

Verifique HTML semântico, ordem de títulos, nomes acessíveis, foco visível, operação por teclado, contraste, tamanho de alvos, textos alternativos, mensagens de estado, prefers-reduced-motion e alternativa textual para gráficos.

Classifique os achados por impacto, cite o arquivo/trecho e proponha a correção mínima. Depois aguarde minha aprovação para implementar.
```

### 11.6 Preparar o PR

```text
Com base no diff atual e nos testes realmente executados, prepare o título e a descrição do pull request.

Inclua o que mudou, por quê, como testar, evidências, decisões, limitações e issue relacionada. Não afirme que um teste passou se ele não foi executado. Não altere arquivos.
```

---

## 12. Preview 0.1 e deploy na Vercel

Publique o primeiro preview somente depois que abertura, diagnóstico e índice estiverem funcionais e testados.

Fluxo recomendado:

1. Faça merge da etapa B na `main` com CI verde.
2. Na Vercel, importe o repositório `pedroconhasca09/codigo-norte`.
3. Confirme que o framework detectado é Vite.
4. Confirme o comando de build e a pasta de saída gerados pela configuração do projeto; não copie valores de outro projeto sem verificar.
5. Não adicione variáveis de ambiente se o MVP não precisar delas.
6. Não ative analytics nesta prova de conceito.
7. Abra a URL gerada e teste desktop, mobile, teclado, âncoras e diagnóstico.
8. Registre a URL do preview no README ou no PR correspondente, identificando-a como prova de conceito.
9. Para PRs seguintes, use os previews automáticos da Vercel para revisar UI antes do merge, se a integração estiver ativa.

Não registre domínio próprio nesta etapa, conforme sua decisão atual.

---

## 13. Como documentar o uso do Copilot Pro sem fabricar evidências

A prova de conceito fica mais forte quando o processo é rastreável:

- mantenha `.github/muse-instructions.md` versionado;
- crie issues com critérios de aceite;
- trabalhe em branches e PRs;
- registre no PR as decisões que você tomou e as sugestões rejeitadas;
- mantenha testes e CI verdes;
- documente correções de sugestões inadequadas do Copilot;
- atualize o README com arquitetura, trade-offs e aprendizados;
- quando uma decisão mudar, atualize o documento correspondente no mesmo PR ou em PR de documentação relacionado.

Não invente métricas como “aumentou minha produtividade em X%” sem medição. É mais crível dizer quais tarefas foram aceleradas, quais exigiram correção e como você validou o resultado.

---

## 14. Sinais para parar e corrigir a direção

Interrompa o Copilot e revise se ele:

- tentar trocar Vite por Next.js sem necessidade aprovada;
- adicionar backend, banco, autenticação, CMS, analytics ou MDX;
- instalar dependência pesada para problema simples;
- apagar ou reescrever documentos aprovados;
- inventar salário, fonte, amostra, ranking ou promessa de emprego;
- apresentar média geral como remuneração júnior;
- criar gráfico sem alternativa acessível;
- remover teste, afrouxar TypeScript ou desativar lint para fazer o build passar;
- executar comando destrutivo ou alterar arquivos fora da issue;
- gerar código que você não consegue explicar;
- afirmar que testou algo sem mostrar comando e resultado.

Resposta curta para retomar o controle:

```text
Pare. Isso saiu do escopo/decisão aprovada. Não faça novas alterações. Explique o que já foi alterado, quais arquivos foram afetados e proponha a menor forma de voltar ao escopo da issue. Aguarde minha decisão.
```

---

## 15. Problemas comuns

### O Copilot parece ignorar os documentos

- Confirme que você abriu a raiz do repositório, não uma subpasta.
- Confirme que `.github/muse-instructions.md` existe na branch atual.
- Inicie uma nova conversa e referencie explicitamente os documentos.
- Peça primeiro um resumo das restrições antes de autorizar código.

### O scaffold quer sobrescrever arquivos

- Pare antes de confirmar.
- Verifique quais arquivos seriam substituídos.
- Preserve `docs/`, `.github/`, README e `.gitignore`.
- Peça uma abordagem que inicialize na raiz sem apagar a base documental.

### O Agent criou uma subpasta de aplicação

- Não continue construindo dentro dela.
- Peça para listar o que foi criado e proponha mover a fundação para a raiz ou desfazer apenas os arquivos da tentativa, com sua aprovação.
- Confira `git status` antes e depois.

### `npm install` ou um script falha

- Copie o erro completo.
- Confirme `node --version` e `npm --version`.
- Não apague `package-lock.json` como primeira tentativa.
- Peça diagnóstico de causa raiz antes de trocar versões ou dependências.

### O CI falha, mas localmente passa

- Compare versão do Node, comando de instalação e scripts.
- Confirme que o workflow usa `npm ci`.
- Verifique diferenças de maiúsculas/minúsculas em nomes de arquivos, especialmente se você desenvolve no Windows.
- Corrija a causa; não remova o check.

### O PR ficou grande demais

- Separe por responsabilidade: fundação, UI, conteúdo, dados e testes podem virar PRs distintos quando fizer sentido.
- Não misture refatoração ampla com nova funcionalidade.
- Se a divisão for arriscada, registre no PR por que as mudanças precisam andar juntas.

### A Vercel publica uma versão diferente do esperado

- Confira branch, commit e status do deploy.
- Confirme que o merge entrou na `main`.
- Verifique build e pasta de saída.
- Não trate preview de PR como produção.

---

## 16. Checklist de “pronto” para cada PR

- [ ] A issue e os critérios de aceite foram atendidos.
- [ ] Nada fora do escopo foi incluído sem justificativa.
- [ ] O diff foi revisado arquivo por arquivo.
- [ ] `npm run lint` passa.
- [ ] `npm run typecheck` passa.
- [ ] `npm run test` passa.
- [ ] `npm run build` passa.
- [ ] Testes E2E relevantes passam, quando existirem.
- [ ] A interface foi testada em desktop e mobile, quando houver UI.
- [ ] A navegação por teclado e o foco visível foram testados.
- [ ] Afirmações factuais e salários têm fonte e limitações.
- [ ] Nenhum segredo ou dado pessoal foi incluído.
- [ ] O GitHub Actions está verde.
- [ ] O PR explica o que mudou, por quê e como testar.
- [ ] Você consegue explicar e defender a implementação.

---

## 17. Próxima ação imediata

Faça nesta ordem:

1. Clone o repositório e abra a raiz no VS Code.
2. Crie a branch `docs/base-do-projeto`.
3. Extraia o pacote de documentos na raiz.
4. Revise `.github/muse-instructions.md` e `docs/`.
5. Commit, push, PR e merge da base documental.
6. Atualize a `main` local.
7. Crie as primeiras issues.
8. Crie a branch `chore/fundacao-vite-react`.
9. Peça ao Copilot primeiro o plano da fundação, sem editar arquivos.
10. Aprove o plano, autorize o Agent e revise cada comando e diff.
11. Rode lint, typecheck, testes e build você mesmo.
12. Abra o PR da fundação e faça merge somente com CI verde.

Depois disso, avance uma issue por vez até o Preview 0.1. Não tente implementar a página inteira em um único prompt: o valor do projeto está justamente em demonstrar decomposição, supervisão, testes e entrega incremental.

---

## Referências oficiais

- Instruções personalizadas do repositório no VS Code: https://docs.github.com/en/copilot/how-tos/configure-custom-instructions-in-your-ide/add-repository-instructions-in-your-ide
- Suporte aos tipos de instruções personalizadas: https://docs.github.com/en/copilot/reference/custom-instructions-support
- Instruções personalizadas no VS Code: https://code.visualstudio.com/docs/agent-customization/custom-instructions
