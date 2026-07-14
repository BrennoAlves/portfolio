---
titulo: "Renda e desempenho no ENEM em Minas Gerais"
subtitulo: "116 mil inscrições no ENEM 2019, e a diferença de renda entre escola pública e privada aparecendo direto nas notas."
data: "2020"
tags: ["Educação", "Data Science", "Python"]
imagemCapa: "./enem-assets/boxplot.png"
descricao: "Mineração de dados do ENEM 2019 em MG revela que alunos de renda mais alta têm desempenho até 25% superior. Análise com 116 mil participantes."
---

## O contexto

Desde 2009, quando virou a porta de entrada para universidades federais pelo SiSU, o ENEM passou a pautar como professores ensinam e como alunos estudam. São mais de 5 milhões de inscrições por ano, o que deixou os dados do exame numa fonte rica pra entender educação no Brasil.

Peguei todos os dados de Minas Gerais em 2019, 116 mil alunos que completaram a prova nas 853 cidades do estado, pra responder uma pergunta simples. Renda familiar faz diferença no desempenho?

## Perfil dos participantes

A diferença entre rede pública e privada começa antes das notas, no perfil de quem fez a prova.

| Característica | Rede Pública (86%) | Rede Privada (14%) |
|----------------|-------------------|-------------------|
| **Gênero predominante** | Mulheres (60,7%) | Mulheres (53,9%) |
| **Idade média** | 18 anos | 17 anos |
| **Raça/cor mais comum** | Pardos (45,5%) | Brancos (68%) |
| **Classe social predominante** | E - até 2 mil (63%) | C - 4 a 10 mil (37%) |

A classe mais comum na rede pública é E, até 2 mil reais. Na privada é C, de 4 a 10 mil.

## Desempenho por rede de ensino

Alunos de escola privada tiraram notas maiores em todas as disciplinas.

| Disciplina | Rede Pública | Rede Privada | Diferença |
|-----------|--------------|--------------|-----------|
| **Redação** | 582 | 793 | -36% |
| **Matemática** | 526 | 667 | -27% |
| **Ciências da Natureza** | 475 | 566 | -19% |
| **Ciências Humanas** | 505 | 594 | -18% |
| **Linguagens** | 520 | 581 | -12% |
| **Média Total** | 522 | 640 | -22,7% |

Redação e matemática são justamente onde cursinho e escola particular mais investem em treino específico pro ENEM.

## A escada da renda

Separando os alunos por classe social, independente da rede de ensino, a progressão fica clara.

| Classe Social | Renda Familiar | Desempenho em relação à Classe E |
|---------------|----------------|----------------------------------|
| **E** | Até 2 mil | Base (100%) |
| **D** | 2 a 4 mil | +8% |
| **C** | 4 a 10 mil | +16% |
| **B** | 10 a 20 mil | +22% |
| **A** | Mais de 20 mil | +25% |

Não é uma linha reta perfeita, mas a tendência é evidente. Quanto maior a renda familiar, melhor a nota média.

### Como ler o boxplot

O gráfico abaixo mostra a distribuição de notas por classe social, uma caixa por faixa de renda.

- Caixa (retângulo colorido), onde está 50% dos alunos, o miolo da turma
- Linha no meio da caixa, a mediana, metade tirou mais e metade tirou menos
- Linhas finas (bigodes), onde está quase todo mundo, 95%
- Pontinhos isolados, valores extremos

Quanto mais alto o boxplot, melhores as notas daquela classe.

![Distribuição de notas por classe social](./enem-assets/boxplot.png)

## O que está por trás dos números

A diferença não vem só da qualidade da escola, vem do pacote completo. Material didático, internet boa, espaço pra estudar em casa, não precisar trabalhar durante o ensino médio, cursinho, aula particular.

Quem tem renda alta consegue investir mais em preparação. E como o exame virou tão importante, esse investimento vira acesso ao ensino superior público.

## O paradoxo do mérito

O ENEM nasceu pra democratizar o acesso às universidades federais. A ideia era boa, uma prova única, igual pra todos, onde só o conhecimento importa.

O problema é que "igual para todos" só funciona se todo mundo larga do mesmo lugar. Quando a renda familiar determina quanto você consegue se preparar, o resultado "meritocrático" acaba reproduzindo desigualdade.

Cotas e cursinhos populares tentam compensar. Mas a vantagem de quem tem mais recursos continua aparecendo em todas as disciplinas.

Se você curte esse tipo de mergulho em dados públicos, tem outra pesquisa minha sobre [a distribuição do Minha Casa, Minha Vida pelo Brasil](/pesquisas/distribuicao-mcmv).
