// o abajur é o botão de tema: a noite se espalha a partir dele
import { toque } from './som';

export function iniciaAbajur() {
  document.addEventListener('click', (e) => {
    const btn = e.target instanceof Element ? e.target.closest('.abajur') : null;
    if (!btn) return;
    const html = document.documentElement;
    const tema = html.dataset.theme === 'noite' ? 'dia' : 'noite';
    try { localStorage.setItem('tema', tema); } catch { /* sem storage */ }
    toque(1500, 0.16, 0.03, 'square');
    setTimeout(() => toque(900, 0.12, 0.03, 'square'), 60);
    const aplica = () => {
      html.dataset.theme = tema;
      // de noite ela dorme, mesmo com o mouse do lado
      if (tema === 'noite') document.getElementById('gata')?.classList.remove('alerta');
    };
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { aplica(); return; }
    const r = btn.getBoundingClientRect();
    html.style.setProperty('--luz-x', `${r.left + r.width / 2}px`);
    html.style.setProperty('--luz-y', `${r.top + r.height * 0.3}px`);
    html.classList.add('trocando-luz');
    document.startViewTransition(aplica).finished.finally(() => html.classList.remove('trocando-luz'));
  });
}
