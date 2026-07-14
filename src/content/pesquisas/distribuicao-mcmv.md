---
titulo: "Distribuição do Minha Casa, Minha Vida no Sudeste"
subtitulo: "Análise geoespacial e econométrica da alocação de 3,5 milhões de unidades habitacionais na região mais populosa do Brasil."
data: "2024"
tags: ["Política Pública", "Data Science", "Python"]
imagemCapa: "./mcmv-assets/image3.webp"
descricao: "Análise geoespacial de 3,5 milhões de unidades do Minha Casa, Minha Vida no Sudeste e o papel do mercado imobiliário na alocação."
---

## Contexto e motivação

O Minha Casa, Minha Vida foi lançado em 2009 como resposta ao déficit habitacional brasileiro. Entre 2009 e 2020 o programa contratou mais de 6 milhões de unidades no país, e o Sudeste responde por cerca de 3,5 milhões dessas contratações.

A pesquisa saiu de uma curiosidade. Será que a distribuição das unidades seguiu o tamanho populacional dos municípios, ou outros fatores entraram na conta? Cruzei os dados do Ministério do Desenvolvimento Regional com informações do IBGE pra visualizar e quantificar isso.

## O que os dados mostram

### Concentração no eixo econômico

A primeira coisa que chama atenção no mapa é como as unidades se concentram no corredor São Paulo-Minas Gerais. Municípios com economia mais forte e mercado imobiliário consolidado receberam mais unidades, mesmo ajustando pela população.

Faz sentido do ponto de vista operacional. Construtora precisa de infraestrutura, fornecedor e mão de obra qualificada, e isso já existe nesses lugares.

### São Paulo e a capilaridade do mercado

São Paulo mostrou uma distribuição mais proporcional ao tamanho dos municípios. Cidades médias do interior, como Campinas e Ribeirão Preto, receberam volumes significativos.

A explicação está na maturidade do setor imobiliário paulista, que opera em escala tanto na capital quanto no interior. Isso facilitou implementar o programa em regiões diferentes do estado.

### Rio de Janeiro e os desafios urbanos

O Rio apresentou um padrão diferente. Vários municípios ficaram abaixo da linha de tendência quando comparamos população e unidades contratadas.

Os motivos são conhecidos. Terra cara, questão fundiária complicada, limitação geográfica. São desafios reais pra qualquer programa habitacional de larga escala na região metropolitana.

## Visualizando a distribuição

O mapa abaixo mostra onde as unidades foram contratadas. Quanto mais escura a região, maior a concentração. Dá pra ver o eixo São Paulo-Minas se destacando.

![Distribuição espacial das unidades habitacionais do MCMV no Sudeste (2009-2020). Quanto mais escuro, maior a concentração.](./mcmv-assets/image3.webp)

## Análise comparativa por estado

Usei regressão linear pra comparar municípios de tamanhos diferentes de forma justa. Município maior deveria ter mais unidades, a linha mostra essa expectativa e os pontos mostram a realidade.

### São Paulo

![Distribuição em São Paulo](./mcmv-assets/image5.webp)

Cidades médias do interior conseguiram atrair volumes significativos, não só a capital. O mercado imobiliário do estado tem estrutura pra operar em escalas e regiões diferentes.

### Rio de Janeiro

![Distribuição no Rio de Janeiro](./mcmv-assets/image7.webp)

No Rio, muitos municípios ficaram abaixo do esperado. As particularidades da região metropolitana fluminense, custo de terra, questões fundiárias e geografia acidentada, pesam contra projetos de larga escala.

## O que isso significa

Programa habitacional de larga escala funciona melhor onde o mercado já tem estrutura consolidada. O problema é que os lugares com mercado mais fraco costumam ser os que mais precisam de habitação social.

Município com restrição urbanística forte ou mercado incipiente acaba ficando pra trás, e os dados do Rio ilustram bem isso. A saída passa por desenhos de política que reconheçam essas diferenças regionais. Talvez incentivo extra pra região de operação difícil, ou modelo alternativo de produção habitacional. O desafio é equalizar sem inviabilizar economicamente os empreendimentos, porque ninguém ganha se o projeto não sai do papel.

Tem mais uma pesquisa minha com dados públicos, sobre [como a renda familiar afeta o desempenho no ENEM](/pesquisas/enem-renda-mg), se você quiser continuar por aqui.
