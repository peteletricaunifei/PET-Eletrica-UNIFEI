// Rolagem suave com a roda do mouse: cada "clique" da roda vira um deslizamento curto.
// Fica de fora (rolagem normal do navegador): celular e tablet, touchpad, zoom com Ctrl,
// caixas com rolagem própria e quem pediu menos movimento no sistema.

const semPreferenciaDeMovimento = window.matchMedia('(prefers-reduced-motion: no-preference)');
const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)');
const SUAVIDADE = 110; // ms; quanto maior, mais longo o deslizamento

let alvo = 0;
let atual = 0;
let aplicado = 0;
let antes = 0;
let quadro = 0;

const parar = () => {
  cancelAnimationFrame(quadro);
  quadro = 0;
};

function passo(agora: number) {
  // Se outra coisa moveu a página (teclado, barra de rolagem, link), a animação desiste
  if (Math.abs(window.scrollY - aplicado) > 2) return parar();
  atual += (alvo - atual) * (1 - Math.exp(-Math.max(agora - antes, 0) / SUAVIDADE));
  antes = agora;
  const chegou = Math.abs(alvo - atual) < 0.5;
  if (chegou) atual = alvo;
  window.scrollTo({ top: atual, behavior: 'instant' });
  aplicado = window.scrollY;
  quadro = chegou ? 0 : requestAnimationFrame(passo);
}

function rolaPorDentro(alvoDoEvento: EventTarget | null) {
  for (let el = alvoDoEvento as Element | null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
  }
  return false;
}

window.addEventListener(
  'wheel',
  (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!semPreferenciaDeMovimento.matches || !temMouse.matches) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (document.documentElement.classList.contains('menu-aberto') || document.querySelector('dialog[open]') || rolaPorDentro(e.target)) return;

    const unidade = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
    const delta = e.deltaY * unidade;
    // Passos miúdos vêm de touchpad, que já é suave
    if (Math.abs(delta) < 40) return parar();

    e.preventDefault();
    if (!quadro) {
      alvo = atual = aplicado = window.scrollY;
      antes = performance.now();
    }
    const fim = document.documentElement.scrollHeight - window.innerHeight;
    alvo = Math.min(Math.max(alvo + delta, 0), fim);
    if (!quadro) quadro = requestAnimationFrame(passo);
  },
  { passive: false },
);

window.addEventListener('keydown', parar);
window.addEventListener('pointerdown', parar);
