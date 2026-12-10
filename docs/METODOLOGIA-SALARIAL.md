# Código Norte — Metodologia salarial

**Data:** 9 de dezembro de 2026  
**Status:** metodologia aprovada por Pedro em 9 de dezembro de 2026  
**Referência principal inicial:** Pesquisa Salarial de Programadores 2026 — Código Fonte TV  
**URL:** https://pesquisa.codigofonte.com.br/2026

## 1. Objetivo

Apresentar salários de forma útil para quem busca estágio ou primeira vaga júnior, sem falsa precisão, sem promessa de ganho e sem transformar média de pesquisa em salário garantido.

O Código Norte deve responder:

- Qual é a ordem de grandeza por nível?
- Como CLT, PJ e bolsa de estágio diferem?
- O que muda por estado, remoto, área e stack quando houver dados defensáveis?
- Qual é a fonte, o período, a amostra e a limitação de cada número?

## 2. Fonte inicial e seus limites

A Pesquisa Salarial de Programadores 2026 do Código Fonte TV informa:

- 17.046 participantes.
- Coleta entre 23 de fevereiro e 9 de junho de 2026.
- Formulário aberto e anônimo divulgado pelos canais do Código Fonte TV.
- Respostas autodeclaradas.
- Limpeza e consolidação estatística antes da publicação.
- Amostragem por conveniência, com audiência do canal provavelmente super-representada.
- Uso recomendado pela própria fonte: panorama do mercado, não censo.

Consequência editorial:

- A pesquisa é referência inicial citada e contextualizada.
- Não é verdade única.
- Não deve ser copiada como base extensa.
- Valores usados devem ser poucos, necessários, atribuídos e ligados à página original.
- Médias por linguagem, framework, estado ou contratação não podem ser lidas como salário de entrada, porque misturam níveis de experiência.

## 3. Recortes permitidos no MVP

### 3.1 Por nível

Recorte principal para o público do Código Norte:

- Estágio.
- Júnior.
- Pleno.
- Sênior.
- Outro/especialista/tech lead/principal, quando a fonte agrupar.

Regras:

- Mostrar que estágio, júnior, pleno e sênior são níveis.
- Explicar que tech lead é função de liderança e especialista é trilha técnica.
- Se a fonte agrupar especialista/tech lead/principal, manter o agrupamento e não separar artificialmente.

### 3.2 Por contratação

- Bolsa de estágio.
- CLT.
- PJ.
- Outro/geral, somente com explicação.

Regras:

- Nunca comparar CLT e PJ só pelo valor mensal bruto.
- Lembrar que CLT pode incluir benefícios, férias, 13º, FGTS e proteções; PJ pode exigir impostos, contabilidade, reserva e ausência de benefícios.
- Calculadora CLT versus PJ fica fora do MVP inicial.

### 3.3 Por estado e remoto

Permitido somente quando:

- a fonte mostrar amostra do recorte;
- o texto deixar claro se é média geral de todos os níveis ou recorte por nível;
- não houver extrapolação para cidades sem dados;
- remoto/local não for inferido a partir de estado de residência.

Exemplo de cuidado: média estadual geral não é salário júnior naquele estado.

### 3.4 Por área e stack

Permitido como contexto de mercado, com alerta de confusão por experiência:

- Linguagem/framework com média alta pode refletir profissionais mais experientes, empresas maiores ou trabalho para exterior.
- Stack não causa salário sozinha.
- Para quem está começando, demanda de entrada, fundamentos e portfólio importam mais que média geral da stack.

## 4. O que não publicar

- Salário por cidade sem fonte e amostra.
- Salário júnior por stack se a fonte só tiver média geral da stack.
- Ranking de “stack que mais paga” sem controlar experiência, empresa, inglês, remoto/exterior e regime.
- Média com centavos como se fosse precisão real.
- Número sem período ou sem link.
- Mistura de fontes incompatíveis em um único valor sem explicar método.
- Projeção futura de salário.
- Promessa de ganho por escolher determinada tecnologia.

## 5. Apresentação dos valores

- Arredondar valores exibidos para a centena de reais mais próxima, salvo quando a fonte exigir reprodução exata em nota metodológica.
- Preferir faixa e mediana quando disponíveis.
- Quando só houver média, chamar de média e alertar que outliers podem puxar o valor.
- Mostrar amostra do recorte quando disponível.
- Mostrar período de coleta junto ao gráfico/tabela, não escondido no rodapé.
- Gráficos precisam de tabela ou texto alternativo acessível.
- Filtros sem dados devem mostrar “dados insuficientes”, não zero.

Formato mínimo de atribuição:

> Fonte: Pesquisa Salarial de Programadores 2026 — Código Fonte TV. Coleta de 23/02/2026 a 09/06/2026, 17.046 participantes, formulário aberto e autodeclarado. Amostra por conveniência; use como panorama, não como censo. Valores arredondados pelo Código Norte.

## 6. Confiança e amostra

A confiança não depende só do tamanho da amostra; depende de representatividade, recorte e compatibilidade.

Rubrica inicial:

| Situação | Confiança para panorama | Uso |
|---|---|---|
| Recorte com 300+ respostas na fonte e definição clara | Média | Pode exibir com limitações |
| Recorte com 100–299 respostas | Média-baixa | Exibir com cautela e amostra visível |
| Recorte com 30–99 respostas | Baixa | Só contexto, sem destaque |
| Recorte com menos de 30 respostas | Insuficiente | Não exibir como estimativa |
| Fonte oficial representativa e definição compatível | Alta para seu escopo | Exibir separando escopo |
| Plataforma de vagas/anúncios | Baixa para salário pago | Usar para demanda/requisitos, não remuneração efetiva |

Observação: mesmo recortes grandes de pesquisa por conveniência não viram censo. Por isso, para o mercado brasileiro geral, a confiança máxima inicial é média.

## 7. Triangulação futura

Fontes complementares devem ser avaliadas por tipo:

| Tipo | Serve para | Limitação |
|---|---|---|
| Dados oficiais brasileiros | Ocupação, estado, remuneração formal | Nem sempre identifica stack/área moderna |
| Pesquisas com comunidade | Stack, nível, regime, remoto | Viés de conveniência e autorrelato |
| Plataformas de vagas | Demanda, requisitos, faixas anunciadas | Anúncio não é contratação nem salário pago |
| Relatórios de recrutamento | Faixas por cargo/nível | Método e amostra nem sempre transparentes |
| Experiência de Pedro | Contexto prático web/QA | Não é estatística |

Regra de triangulação:

- Não fundir números de métodos diferentes em média única.
- Mostrar fontes lado a lado quando divergirem.
- Explicar por que divergem: amostra, nível, regime, geografia, período ou definição de salário.

## 8. Modelo de dados salarial

Cada registro deve ter:

```ts
type SalaryEstimate = {
  id: string;
  sourceId: string;
  level?: "estagio" | "junior" | "pleno" | "senior" | "especialista-tech-lead";
  contract: "bolsa-estagio" | "clt" | "pj" | "outro" | "geral";
  geography: string;
  remote?: boolean;
  careerId?: string;
  stackId?: string;
  metric: "media" | "mediana" | "faixa";
  value?: number;
  range?: { min: number; max: number };
  sampleSize?: number;
  period: string;
  scopeNote: string;
  limitations: string[];
  confidence: "alta" | "media" | "media-baixa" | "baixa" | "insuficiente";
  accessedAt: string;
};
```

Validações:

- Sem `sourceId`, não publica.
- Sem `period`, não publica.
- Sem `scopeNote`, não publica.
- Sem `limitations`, não publica.
- Recorte estadual/stack/área sem amostra exige justificativa ou vira “dados insuficientes”.
- Valor exibido deve ser derivado por arredondamento documentado, não digitado livremente na interface.

## 9. Processo de atualização

1. Registrar fonte, URL, data de acesso e período.
2. Extrair apenas valores necessários ao MVP.
3. Conferir definição: nível, regime, geografia, área/stack e métrica.
4. Registrar amostra do recorte.
5. Classificar confiança.
6. Escrever limitação em linguagem simples.
7. Revisar se o número pode ser mal lido como salário de entrada.
8. Publicar com atribuição e link.
9. Revisar quando sair nova edição da pesquisa ou fonte complementar relevante.

## 10. Texto curto para a interface

> Salário não é promessa. Os valores abaixo são médias de pesquisa com profissionais que responderam voluntariamente, em período e amostra indicados. Eles ajudam a entender ordem de grandeza, mas variam por experiência, empresa, cidade, regime de contratação, inglês, portfólio e negociação. Quando não houver dados suficientes, o Código Norte diz isso em vez de inventar um número.

## 11. Critérios de aceite

- Todo número salarial tem fonte, período, escopo, métrica e limitação.
- Médias gerais por estado/stack não são apresentadas como salário júnior.
- CLT, PJ e bolsa não são comparados só pelo bruto mensal.
- Valores são arredondados e sem falsa precisão.
- Recortes pequenos viram cautela ou “dados insuficientes”.
- Gráficos têm alternativa em tabela/texto.
- A página original da pesquisa é linkada.
- A metodologia admite viés de conveniência.
