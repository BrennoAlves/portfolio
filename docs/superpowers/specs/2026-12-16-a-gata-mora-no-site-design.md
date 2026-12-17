# A gata mora no site

**Por quê.** A repaginada de julho de 2026 deixou o site com cara de IA: letra de terminal, etiquetas cinza, cards iguais e animação genérica. O Brenno quer conforto, e gosta de animação, som e transição. A regra é que cada movimento e cada som venha de alguma coisa dele.

**Decisões do Brenno**
- A gata acompanha a navegação e se parece com a gata de verdade (tricolor, cara preta, risco laranja no focinho).
- As linhas são cordas de baixo, o abajur é o botão de tema.
- A chuva de pontos do rodapé sai.
- As capas de projeto e pesquisa são cenas animadas.
- O título não pode lembrar Comic Sans.

**Segunda rodada, mesma noite.** O Brenno achou que as imagens geradas tinham cara de IA e não gostou dos quadros de tamanhos diferentes. Pediu conforto com cara moderna, como a versão de maio, "tipo um Notion", com gracinha, capricho e requinte. Então:
- Nenhuma imagem gerada no site. Gata, abajur e pão são SVG desenhados em código, com linha fina e cor chapada.
- Fundo branco, cinza quente, etiquetas em tom pastel, quadros 2 x 2 iguais, uma fonte só (Instrument Sans).
- `cc` e Bolão na home. Os projetos que só têm GitHub viram lista em `/projetos`.
- O retrato é o único desenho que não é vetor, porque é dele.

**Como funciona**
- `Gata.astro` persiste entre páginas (`transition:persist`) e anda até o `[data-gata]` da página nova (`scripts/gata.ts`).
- `Prateleira.astro` é a corda com o abajur, e toda página tem uma.
- `Capa.astro` escolhe a cena pelo id do artigo. Artigo novo precisa de uma cena em `components/capas/` e uma linha em `feitos`, no `consts.ts`.
- Sons sintetizados em `scripts/som.ts`, só depois do primeiro gesto, com botão de desligar que fica salvo.
- Movimento reduzido: as capas param num quadro que conta a história e a gata muda de lugar sem andar.

**Dados nas capas.** Bolão é uma simulação com Poisson (1,6 e 0,9 gol de média, 90 jogos, semente fixa). ENEM usa os percentuais do artigo, e os pontos são ilustrativos. MCMV é o mapa da pesquisa redesenhado em pontos, com tamanho lido das faixas do mapa original (`capas/sudeste.json`). `cc` mostra o aviso de disco cheio que o artigo conta.

**Cuidado.** O minificador de CSS apaga `animation` abreviado sem nome. Quando o nome vem do `style`, use as propriedades por extenso.

**Alternativas descartadas.** Site como um cômodo ilustrado (esconde o texto e é ruim no celular) e caderno rabiscado (comum demais em portfólio).

**Terceira rodada. Textos e gráficos dos artigos.**
- Textos reescritos no jeito do Brenno. Frase curta, "para" por extenso, "você", sem dois pontos, sem travessão, sem "isso e não aquilo", sem final triunfante, rindo de si mesmo. Os fatos e os números são os mesmos.
- Artigos viraram MDX para receber componentes. Os gráficos ficam em `components/graficos/` e o comportamento em `scripts/graficos.ts`.
- Contas feitas na página com a fórmula de verdade (margem, Poisson com Dixon-Coles). O gráfico de risco é uma versão simplificada e diz isso na nota.
- `municipios.json` foi lido dos pontos dos gráficos originais, com valores aproximados. São Paulo capital saiu 420 mil contra 410.665 na legenda do mapa. Em São Paulo foram lidos 455 pontos, e os colados ficaram de fora. No Rio foram 81, com 91% abaixo da linha do Sudeste.
