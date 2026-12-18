// comportamento dos gráficos dos artigos. cada figura com data-grafico tem a sua função
import { toque } from './som';

const pct = (v: number, casas = 0) => `${(v * 100).toFixed(casas).replace('.', ',')}%`;
const todos = <T extends Element>(r: ParentNode, s: string) => [...r.querySelectorAll<T>(s)];

function opcoes(fig: HTMLElement, muda: (b: HTMLButtonElement) => void) {
  const bs = todos<HTMLButtonElement>(fig, '.opcoes button');
  bs.forEach((b) => b.addEventListener('click', () => {
    bs.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    toque(320, 0.12, 0.05);
    muda(b);
  }));
  const ativo = bs.find((b) => b.getAttribute('aria-pressed') === 'true');
  if (ativo) muda(ativo);
}

const erf = (x: number) => {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x < 0 ? -y : y;
};

const tipos: Record<string, (fig: HTMLElement) => void> = {
  margem(fig) {
    const bruta = [1 / 1.5, 1 / 4.2, 1 / 7.5];
    const soma = bruta.reduce((a, b) => a + b, 0);
    let a = 1, b = 2;
    for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (bruta.reduce((s, p) => s + p ** m, 0) > 1) a = m; else b = m; }
    const modos: Record<string, [number[], string]> = {
      bruta: [bruta, `A soma dá ${pct(soma, 1)}. O que passa de 100% é o ganho da casa.`],
      prop: [bruta.map((p) => p / soma), 'Fecha em 100%, tirando a mesma proporção de todo mundo.'],
      power: [bruta.map((p) => p ** a), 'Fecha em 100%, tirando mais do azarão, que costuma vir caro.'],
    };
    const linhas = todos<HTMLElement>(fig, '.linha-barra');
    opcoes(fig, (bt) => {
      const [v, frase] = modos[bt.dataset.modo ?? 'bruta'];
      linhas.forEach((l, i) => { l.style.setProperty('--v', String(v[i])); l.querySelector('strong')!.textContent = pct(v[i], 1); });
      fig.querySelector('.leitura')!.textContent = frase;
    });
  },

  matriz(fig) {
    const r = (n: string) => fig.querySelector<HTMLInputElement>(`[data-r="${n}"]`)!;
    const fat = [1, 1, 2, 6, 24, 120];
    const poisson = (l: number, k: number) => (Math.exp(-l) * l ** k) / fat[k];
    const conta = () => {
      const m = Number(r('casa').value), n = Number(r('fora').value), rho = r('dc').checked ? -0.13 : 0;
      fig.querySelector('[data-o="casa"]')!.textContent = m.toFixed(1).replace('.', ',');
      fig.querySelector('[data-o="fora"]')!.textContent = n.toFixed(1).replace('.', ',');
      const ps = todos<HTMLElement>(fig, '.casa').map((el) => {
        const c = Number(el.dataset.c), f = Number(el.dataset.f);
        const tau = c === 0 && f === 0 ? 1 - m * n * rho : c === 0 && f === 1 ? 1 + m * rho : c === 1 && f === 0 ? 1 + n * rho : c === 1 && f === 1 ? 1 - rho : 1;
        return { el, c, f, p: Math.max(0, poisson(m, c) * poisson(n, f) * tau) };
      });
      const top = ps.reduce((a, b) => (b.p > a.p ? b : a));
      let v = 0, e = 0, d = 0;
      ps.forEach((x) => {
        x.el.style.setProperty('--p', Math.min(1, x.p / 0.2).toFixed(3));
        x.el.classList.toggle('forte', x.p > 0.155);
        x.el.classList.toggle('top', x === top);
        x.el.textContent = x.p >= 0.02 ? pct(x.p) : '';
        x.el.dataset.dica = `${pct(x.p, 1)}|${x.c} x ${x.f}`;
        if (x.c > x.f) v += x.p; else if (x.c === x.f) e += x.p; else d += x.p;
      });
      const t = v + e + d;
      fig.querySelector('.leitura')!.textContent = `Placar mais provável ${top.c} x ${top.f}. Casa vence ${pct(v / t)}, empate ${pct(e / t)}, visitante vence ${pct(d / t)}.`;
    };
    ['casa', 'fora', 'dc'].forEach((n) => r(n).addEventListener('input', conta));
    conta();
  },

  risco(fig) {
    const gap = fig.querySelector<HTMLInputElement>('[data-r="gap"]')!, svg = fig.querySelector('svg')!;
    const mira = fig.querySelector<SVGGElement>('.mira')!, [c1, c2] = todos<SVGCircleElement>(mira, 'circle');
    const X = (t: number) => 44 + t * 476, Y = (p: number) => 272 - p * 250;
    const chance = (t: number, s: number) => 0.5 * (1 + erf((s * Number(gap.value)) / ((1.5 + t * 28) * Math.SQRT2)));
    let t = 0.5;
    const aponta = (mostra: boolean) => {
      mira.classList.toggle('ativa', mostra);
      mira.querySelector('line')!.setAttribute('transform', `translate(${X(t)} 0)`);
      const f = chance(t, 1), a = chance(t, -1);
      c1.setAttribute('cx', String(X(t))); c1.setAttribute('cy', String(Y(f)));
      c2.setAttribute('cx', String(X(t))); c2.setAttribute('cy', String(Y(a)));
      svg.dataset.dica = `${pct(f)} e ${pct(a)}|Chance de quem está na frente e de quem está atrás`;
    };
    const desenha = () => {
      fig.querySelector('[data-o="gap"]')!.textContent = gap.value;
      for (const [k, s] of [['frente', 1], ['atras', -1]] as const) {
        let d = '';
        for (let i = 0; i <= 60; i++) d += `${i ? 'L' : 'M'}${X(i / 60).toFixed(1)} ${Y(chance(i / 60, s)).toFixed(1)}`;
        fig.querySelector(`[data-s="${k}"]`)!.setAttribute('d', d);
        const y = Y(chance(1, s)), outro = Y(chance(1, -s)), perto = Math.abs(y - outro) < 22;
        fig.querySelector(`[data-n="${k}"]`)!.setAttribute('y', String(perto ? (y + outro) / 2 + (s > 0 ? -7 : 17) : y + 5));
      }
      aponta(mira.classList.contains('ativa'));
    };
    gap.addEventListener('input', desenha);
    svg.addEventListener('pointermove', (e) => {
      const r = svg.getBoundingClientRect();
      t = Math.min(1, Math.max(0, (((e.clientX - r.left) / r.width) * 640 - 44) / 476));
      aponta(true);
    });
    svg.addEventListener('pointerleave', () => aponta(false));
    svg.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      t = Math.min(1, Math.max(0, t + (e.key === 'ArrowRight' ? 0.05 : -0.05)));
      aponta(true);
      dica(svg, null);
    });
    svg.addEventListener('focus', () => aponta(true));
    svg.addEventListener('blur', () => aponta(false));
    desenha();
  },

  regras(fig) {
    const hora = fig.querySelector<HTMLInputElement>('[data-r="hora"]')!;
    const x = (h: number) => 20 + h * 25;
    let critico = false, nome = '';
    const conta = () => {
      const h = Number(hora.value), silencio = h >= 22 || h < 8, espera = silencio && !critico;
      fig.querySelector('[data-o="hora"]')!.textContent = `${h}h`;
      const chega = espera ? (h >= 22 ? 24 : 8) : h;
      fig.querySelector('.origem')!.setAttribute('cx', String(x(h)));
      fig.querySelector('.entrega')!.setAttribute('cx', String(x(chega)));
      fig.querySelector('.espera')!.setAttribute('d', espera ? `M${x(h)} 72Q${(x(h) + x(chega)) / 2} ${72 - Math.max(22, (x(chega) - x(h)) * 0.32)} ${x(chega)} 72` : '');
      fig.classList.toggle('guardado', espera);
      fig.classList.toggle('critico', critico);
      fig.querySelector('.telegram strong')!.textContent = nome;
      fig.querySelector('.telegram p')!.textContent = espera
        ? 'Guardado em disco. Sai no resumo das 8h e ninguém acorda.'
        : critico && silencio ? `Chega às ${h}h mesmo. Acorda, Brenno.` : `Chega às ${h}h, na hora.`;
    };
    hora.addEventListener('input', conta);
    opcoes(fig, (b) => { critico = b.dataset.critico === '1'; nome = b.textContent ?? ''; conta(); });
  },

  troca(fig) {
    opcoes(fig, (b) => { fig.dataset.modo = b.dataset.modo; });
  },

  frases(fig) {
    const alvo = fig.querySelector<HTMLElement>('.ilha-pink strong')!;
    let lista: string[] = [], i = 0, relogio = 0;
    const mostra = () => {
      alvo.textContent = lista[i % lista.length];
      alvo.classList.remove('troca');
      void alvo.offsetWidth;
      alvo.classList.add('troca');
      i++;
    };
    opcoes(fig, (b) => {
      lista = (b.dataset.frases ?? '').split('|');
      i = 0;
      clearInterval(relogio);
      mostra();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) relogio = window.setInterval(() => { if (fig.isConnected) mostra(); else clearInterval(relogio); }, 2200);
    });
  },

  porta(fig) {
    opcoes(fig, (b) => { fig.querySelector<SVGElement>('.porta')!.dataset.modo = b.dataset.modo; });
  },

  mapa(fig) {
    const svg = fig.querySelector<SVGElement>('.mapa')!;
    opcoes(fig, (b) => {
      const f = b.dataset.faixa ?? 'todas';
      svg.classList.toggle('filtrado', f !== 'todas');
      todos(svg, 'circle').forEach((c) => c.classList.toggle('on', c.getAttribute('data-f') === f));
    });
  },

  municipios(fig) {
    opcoes(fig, (b) => todos<SVGElement>(fig, 'svg[data-uf]').forEach((s) => s.classList.toggle('some', s.dataset.uf !== b.dataset.uf)));
  },
};

// ---- dica que segue o mouse, o toque e o foco ----
let caixa: HTMLDivElement | null = null;
function dica(el: Element | null, e: PointerEvent | null) {
  const texto = el?.getAttribute('data-dica');
  if (!el || !texto) { caixa?.classList.remove('ativa'); return; }
  if (!caixa?.isConnected) {
    caixa = document.createElement('div');
    caixa.className = 'dica';
    caixa.append(document.createElement('strong'), document.createElement('span'));
    document.body.append(caixa);
  }
  const [valor, rotulo = ''] = texto.split('|');
  caixa.children[0].textContent = valor;
  caixa.children[1].textContent = rotulo;
  const r = el.getBoundingClientRect();
  const x = e ? e.clientX : r.left + r.width / 2, y = e ? e.clientY : r.top + 8;
  const meia = caixa.offsetWidth / 2 + 8;
  caixa.style.transform = `translate(${Math.min(innerWidth - meia, Math.max(meia, x))}px, ${Math.max(70, y)}px) translate(-50%, calc(-100% - 14px))`;
  caixa.classList.add('ativa');
}

// bolinhas andando pelas setas dos diagramas
function animaDiagramas() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ns = 'http://www.w3.org/2000/svg';
  document.querySelectorAll<SVGSVGElement>('.diagrama svg').forEach((svg) => {
    if (svg.querySelector('.correio')) return;
    svg.querySelectorAll<SVGPathElement>('path[marker-end]').forEach((p, i) => {
      const c = document.createElementNS(ns, 'circle'), m = document.createElementNS(ns, 'animateMotion');
      c.setAttribute('r', '4'); c.setAttribute('class', 'correio');
      Object.entries({ path: p.getAttribute('d') ?? '', dur: '2.4s', begin: `${(i % 6) * 0.3}s`, repeatCount: 'indefinite', calcMode: 'spline', keyPoints: '0;1;1', keyTimes: '0;0.6;1', keySplines: '.4 0 .4 1;0 0 1 1' }).forEach(([k, v]) => m.setAttribute(k, v));
      c.append(m);
      svg.append(c);
    });
  });
}

export function iniciaGraficos() {
  const move = (e: PointerEvent) => dica(e.target instanceof Element ? e.target.closest('[data-dica]') : null, e);
  document.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerdown', move, { passive: true });
  document.addEventListener('focusin', (e) => {
    if (e.target instanceof Element && e.target.matches(':focus-visible')) dica(e.target.closest('[data-dica]'), null);
  });
  document.addEventListener('focusout', () => dica(null, null));
  document.addEventListener('scroll', () => dica(null, null), { passive: true });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: 0.3 });
  document.addEventListener('astro:page-load', () => {
    document.querySelectorAll<HTMLElement>('[data-grafico]').forEach((f) => {
      if (f.dataset.pronto) return;
      f.dataset.pronto = '1';
      tipos[f.dataset.grafico ?? '']?.(f);
      io.observe(f);
    });
    animaDiagramas();
  });
}
