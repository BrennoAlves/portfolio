# brennoalves.com

Meu site pessoal, com os projetos que eu faço por curiosidade e algumas pesquisas com dados públicos.

**[brennoalves.com](https://www.brennoalves.com)**

## O que tem aqui

- **Uma gata que mora no site.** Ela dorme na prateleira, abre um olho quando o mouse chega perto, ronrona com carinho e anda de uma página para a outra.
- **Linhas que são cordas de baixo.** Passou o mouse, a corda vibra e toca a nota.
- **Um abajur no lugar do botão de tema.** A noite se espalha a partir dele.
- **Capas animadas feitas com dados.** Cada projeto tem uma cena em SVG montada com os números dele, sem imagem pronta.
- **Gráficos para mexer** dentro dos artigos, com as contas feitas na própria página.

Tudo isso respeita quem prefere menos movimento, funciona pelo teclado e tem um botão para desligar o som.

## Tecnologia

[Astro](https://astro.build) gerando páginas estáticas, MDX para os artigos, Tailwind e daisyUI no estilo. Os sons são sintetizados no navegador e os desenhos são SVG escritos à mão, então a página inicial pesa pouco mais de 100 KB.

## Rodar

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # confere os tipos e gera o site em dist/
```

## Por onde começar a ler

| Caminho | O que é |
| --- | --- |
| `src/content/` | Os artigos de projetos e pesquisas |
| `src/components/capas/` | As capas animadas |
| `src/components/graficos/` | Os gráficos dos artigos |
| `src/components/GataDesenho.astro` | A gata |
| `src/scripts/` | Som, cordas, gata, abajur e o comportamento dos gráficos |
| `src/styles/` | Cores, tipografia e estilo dos gráficos |

O texto e as imagens são meus. O código pode ser reaproveitado à vontade.
