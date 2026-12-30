// Links para outros sites (Drive, YouTube, Instagram…) abrem em uma nova aba, e o site do PET continua aberto.
// Vale para todas as páginas, inclusive os textos dos projetos e das notícias: não é preciso marcar cada link.
const AVISO = ' (abre em nova aba)';

for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')) {
  if (link.host === location.host) continue;
  link.target = '_blank';
  link.rel = 'noopener';
  // quem usa leitor de tela fica sabendo antes de clicar
  const rotulo = link.getAttribute('aria-label');
  if (rotulo) {
    link.setAttribute('aria-label', rotulo + AVISO);
  } else {
    const aviso = document.createElement('span');
    aviso.className = 'visually-hidden';
    aviso.textContent = AVISO;
    link.append(aviso);
  }
}
