// a gata mora no site. o elemento persiste entre páginas e anda até o próximo [data-gata]
import { ronrona, toque } from './som';

type Ponto = { x: number; y: number };
let pos: Ponto | null = null;
let anim: Animation | null = null;
let passos = 0;
let fimCarinho = 0;
let viagem = 0;

const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const gata = () => document.getElementById('gata');
const noite = () => document.documentElement.dataset.theme === 'noite';
const tr = (p: Ponto) => `translate(${p.x}px, ${p.y}px)`;

function destino(): Ponto | null {
  const g = gata();
  const m = document.querySelector('[data-gata="visita"].aqui') ?? document.querySelector('[data-gata]');
  if (!g || !m) return null;
  const r = m.getBoundingClientRect();
  return { x: r.left + scrollX + r.width / 2 - g.offsetWidth / 2, y: r.bottom + scrollY - g.offsetHeight + 3 };
}

function poe(p: Ponto) {
  const g = gata();
  if (!g) return;
  pos = p;
  g.style.transform = tr(p);
  g.style.visibility = 'visible';
}

function para(g: HTMLElement) {
  clearInterval(passos);
  g.classList.remove('andando', 'direita');
}

export async function vai() {
  const g = gata(), p = destino();
  if (!g) return;
  if (!p) { g.style.visibility = 'hidden'; pos = null; return; }
  const minha = ++viagem;
  if (anim) {
    const m = new DOMMatrix(getComputedStyle(g).transform);
    anim.cancel();
    anim = null;
    if (pos) pos = { x: m.e, y: m.f };
  }
  para(g);
  if (!pos || calmo() || Math.hypot(p.x - pos.x, p.y - pos.y) < 6) { poe(p); return; }

  g.style.visibility = 'visible';
  g.classList.remove('alerta', 'ronrona');
  ronrona(false);
  g.classList.add('andando');
  g.classList.toggle('direita', p.x > pos.x);
  passos = window.setInterval(() => toque(120 + Math.random() * 40, 0.1, 0.05), 230);

  const passo = async (quadros: Keyframe[], duration: number, fim: Ponto) => {
    const a = g.animate(quadros, { duration, fill: 'forwards' });
    anim = a;
    try { await a.finished; } catch { return false; }
    if (minha !== viagem) return false;
    poe(fim);
    a.cancel();
    anim = null;
    return true;
  };

  const de = pos, dx = p.x - de.x, dy = p.y - de.y;
  let chao = de;
  if (Math.abs(dy) > 4) {
    chao = { x: de.x + dx * 0.3, y: p.y };
    const alto = { x: (de.x + chao.x) / 2, y: Math.min(de.y, p.y) - 70 };
    const ok = await passo(
      [{ transform: tr(de), easing: 'ease-out' }, { transform: tr(alto), easing: 'ease-in' }, { transform: tr(chao) }],
      Math.min(900, 420 + Math.abs(dy) * 0.35), chao);
    if (!ok) return;
    toque(90, 0.2, 0.09);
  }
  const ok = await passo([{ transform: tr(chao) }, { transform: tr(p) }], Math.max(250, (Math.abs(p.x - chao.x) / 230) * 1000), p);
  if (ok) para(g);
}

function carinho() {
  const g = gata();
  if (!g || g.classList.contains('andando')) return;
  g.classList.add('ronrona');
  ronrona(true);
  clearTimeout(fimCarinho);
  fimCarinho = window.setTimeout(() => { g.classList.remove('ronrona'); ronrona(false); }, 1400);
}

export function iniciaGata() {
  document.addEventListener('pointermove', (e) => {
    const g = gata();
    if (!g || !pos || g.classList.contains('andando')) return;
    if (e.target instanceof Node && g.contains(e.target)) { carinho(); return; }
    const r = g.getBoundingClientRect();
    const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
    g.classList.toggle('alerta', d < 260 && !noite());
  }, { passive: true });

  document.addEventListener('click', (e) => {
    const alvo = e.target instanceof Element ? e.target : null;
    if (alvo?.closest('#gata')) carinho();
    const chama = alvo?.closest<HTMLElement>('[data-chama-gata]');
    if (!chama) return;
    const aqui = document.querySelector('[data-gata="visita"]');
    const veio = aqui?.classList.toggle('aqui') ?? false;
    chama.textContent = veio ? 'Deixar ela voltar' : 'Chamar a gata';
    void vai();
  });

  // a prateleira balança, ela dá um pulinho
  document.addEventListener('corda', (e) => {
    const g = gata();
    if (calmo() || !g || g.classList.contains('andando') || !(e.target instanceof Element) || !e.target.matches('.corda-prateleira')) return;
    g.firstElementChild?.animate([{ translate: '0 0' }, { translate: '0 -9px' }, { translate: '0 0' }], { duration: 280, easing: 'ease-out' });
  });

  // fonte carregou, imagem abriu, janela mudou: acompanha sem andar
  const reposiciona = () => {
    if (anim) return;
    const p = destino();
    if (p && pos) poe(p);
  };
  const ro = new ResizeObserver(reposiciona);
  const observa = () => { ro.disconnect(); ro.observe(document.body); };
  observa();
  document.addEventListener('astro:after-swap', () => { observa(); void vai(); });
  void vai();
}
