// sons do site, todos sintetizados na hora. só tocam depois do primeiro gesto da pessoa
let ctx: AudioContext | undefined;
let saida: GainNode;
let ronco: GainNode;
const cordas = new Map<number, AudioBuffer>();

export function somLigado() {
  try { return localStorage.getItem('som') !== 'off'; } catch { return true; }
}

export function trocaSom() {
  const liga = !somLigado();
  try { localStorage.setItem('som', liga ? 'on' : 'off'); } catch { /* sem storage */ }
  if (!liga) ronrona(false);
  return liga;
}

const pode = () => ctx?.state === 'running' && somLigado();

function acorda() {
  if (!ctx) {
    ctx = new AudioContext();
    saida = ctx.createGain();
    saida.gain.value = 0.45;
    saida.connect(ctx.destination);
    montaRonco(ctx);
  }
  void ctx.resume();
}

export function iniciaSom() {
  addEventListener('pointerdown', acorda, { capture: true });
  addEventListener('keydown', acorda, { capture: true });
}

// ruído grave, pulsando a 25 Hz e respirando devagar
function montaRonco(c: AudioContext) {
  const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = buf.getChannelData(0);
  let u = 0;
  for (let i = 0; i < d.length; i++) { u = (u + 0.03 * (Math.random() * 2 - 1)) / 1.02; d[i] = u * 5; }
  const ruido = c.createBufferSource();
  ruido.buffer = buf;
  ruido.loop = true;
  const filtro = c.createBiquadFilter();
  filtro.type = 'lowpass';
  filtro.frequency.value = 420;
  const modula = (tipo: OscillatorType, freq: number, base: number, prof: number) => {
    const g = c.createGain(); g.gain.value = base;
    const o = c.createOscillator(); o.type = tipo; o.frequency.value = freq;
    const p = c.createGain(); p.gain.value = prof;
    o.connect(p).connect(g.gain); o.start();
    return g;
  };
  ronco = c.createGain();
  ronco.gain.value = 0;
  ruido.connect(filtro).connect(modula('sawtooth', 25, 0.5, 0.5)).connect(modula('sine', 0.45, 0.7, 0.3)).connect(ronco).connect(saida);
  ruido.start();
}

export function ronrona(liga: boolean) {
  if (!ctx || !ronco) return;
  ronco.gain.setTargetAtTime(liga && pode() ? 1.1 : 0, ctx.currentTime, liga ? 0.12 : 0.35);
}

// corda dedilhada, Karplus-Strong
export function nota(freq: number, volume = 0.5) {
  if (!pode() || !ctx) return;
  let buf = cordas.get(freq);
  if (!buf) {
    const sr = ctx.sampleRate, n = Math.round(sr / freq), total = Math.floor(sr * 2.6);
    buf = ctx.createBuffer(1, total, sr);
    const d = buf.getChannelData(0);
    let p = 0;
    for (let i = 0; i < n; i++) { p = p * 0.55 + (Math.random() * 2 - 1) * 0.45; d[i] = p; }
    for (let i = n; i < total; i++) d[i] = (d[i - n] + (d[i - n + 1] ?? 0)) * 0.5 * 0.9985;
    for (let i = 0; i < total; i++) d[i] *= Math.min(1, (total - i) / (sr * 0.5));
    cordas.set(freq, buf);
  }
  const s = ctx.createBufferSource(); s.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100;
  const g = ctx.createGain(); g.gain.value = volume;
  s.connect(f).connect(g).connect(saida);
  s.start();
}

export function toque(freq = 160, volume = 0.25, dur = 0.07, tipo: OscillatorType = 'triangle') {
  if (!pode() || !ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = tipo;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(freq * 0.5, t + dur);
  g.gain.setValueAtTime(volume, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(saida);
  o.start();
  o.stop(t + dur);
}

// casca de pão estalando
export function estala() {
  for (let i = 0; i < 14; i++) {
    setTimeout(() => toque(900 + Math.random() * 1900, 0.04 + Math.random() * 0.06, 0.018, 'square'), i * 85 + Math.random() * 80);
  }
}
