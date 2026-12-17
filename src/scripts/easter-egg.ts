declare global {
  interface Window {
    __egg?: number;
  }
}

export function showEasterEgg() {
  if (window.__egg) return;
  window.__egg = 1;
  console.log(
    '%cPrazer, Brenno.%c\n\n' +
    '   /\\_/\\     A gata gorda revisou\n' +
    '  ( -.- )    cada linha desse site.\n' +
    '   =( I )=\n\n' +
    'As linhas do site são cordas de baixo. Dá pra tocar.\n' +
    'Se a gata estiver dormindo, pode fazer carinho.\n\n' +
    'brenno1231@outlook.com   github.com/BrennoAlves',
    'font-size: 18px; font-weight: 700; color: #a2522b;',
    'font-size: 12px; color: inherit;'
  );
}
