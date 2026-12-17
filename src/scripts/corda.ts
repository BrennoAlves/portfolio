// cordas de baixo: vibram e tocam ao passar o mouse, tocar na tela ou usar o teclado
import { nota } from './som';

type Onda = { el: HTMLElement; path: SVGPathElement; forca: number; x: number; t: number };
const ondas = new Map<HTMLElement, Onda>();
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let ultima = 0;

function desenha(agora: number) {
  for (const [el, o] of ondas) {
    const w = el.clientWidth, meio = el.clientHeight / 2, t = (agora - o.t) / 1000;
    const amp = o.forca * Math.exp(-t * 2.6);
    if (amp < 0.25 || !el.isConnected) {
      ondas.delete(el);
      el.classList.remove('vibra');
      continue;
    }
    let d = '';
    for (let i = 0; i <= 48; i++) {
      const x = i / 48;
      let y = 0;
      for (let k = 1; k <= 4; k++) {
        y += Math.sin(k * Math.PI * o.x) * Math.sin(k * Math.PI * x) * Math.cos(t * 62 * k) / (k * k) * Math.exp(-t * k * 0.8);
      }
      d += `${i ? 'L' : 'M'}${(x * w).toFixed(1)} ${(meio + y * amp).toFixed(1)}`;
    }
    o.path.setAttribute('d', d);
  }
  if (ondas.size) requestAnimationFrame(desenha);
}

function toca(el: HTMLElement, clientX: number | null, volume: number) {
  const r = el.getBoundingClientRect();
  const x = clientX === null ? 0.5 : (clientX - r.left) / r.width;
  nota(Number(el.dataset.nota), volume);
  el.dispatchEvent(new CustomEvent('corda', { bubbles: true }));
  const path = el.querySelector('path');
  if (calmo() || !path) return;
  const parado = ondas.size === 0;
  ondas.set(el, { el, path, forca: Math.min(15, 6 + volume * 16), x: Math.min(0.95, Math.max(0.05, x)), t: performance.now() });
  el.classList.add('vibra');
  if (parado) requestAnimationFrame(desenha);
}

const corda = (e: Event) => (e.target instanceof Element ? e.target.closest<HTMLElement>('.corda') : null);

export function iniciaCordas() {
  document.addEventListener('pointerover', (e) => {
    const el = corda(e);
    if (!el || e.pointerType !== 'mouse' || (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) return;
    const agora = performance.now();
    if (agora - ultima < 70) return;
    ultima = agora;
    toca(el, e.clientX, 0.38);
  });
  document.addEventListener('click', (e) => {
    const el = corda(e);
    if (el) toca(el, e.detail ? e.clientX : null, 0.6);
  });
}
