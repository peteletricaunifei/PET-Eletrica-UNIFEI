// Rolagem fluida com a roda do mouse. Devagar, cada clique da roda vira um deslizamento curto;
// rápido, a página ganha embalo e continua deslizando depois que a roda para (as contas estão em inercia.ts).
// Fica de fora (rolagem normal do navegador): celular e tablet, touchpad, zoom com Ctrl,
// caixas com rolagem própria e quem pediu menos movimento no sistema.
import { distancia, embalo, mola, passoDeRoda, resposta } from './inercia';

const semPreferenciaDeMovimento = window.matchMedia('(prefers-reduced-motion: no-preference)');
const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)');

let alvo = 0;
let atual = 0;
let velocidade = 0;
let aplicado = 0;
let forca = 0;
let antes = 0;
let ultimoClique = -Infinity;
let ultimoTouchpad = -Infinity;
let menorPasso = Infinity;
let quadro = 0;

const parar = () => {
  cancelAnimationFrame(quadro);
  quadro = 0;
  velocidade = 0;
  forca = 0;
};

function passo(agora: number) {
  // Se outra coisa moveu a página (teclado, barra de rolagem, link), a animação desiste
  if (Math.abs(window.scrollY - aplicado) > 2) return parar();
  const dt = Math.min(Math.max(agora - antes, 0), 34) / 1000; // depois de uma travada, continua de onde estava em vez de saltar
  antes = agora;
  ({ posicao: atual, velocidade } = mola(atual, velocidade, alvo, resposta(forca), dt));
  const chegou = Math.abs(alvo - atual) < 0.5 && Math.abs(velocidade) < 20;
  if (chegou) atual = alvo;
  window.scrollTo({ top: atual, behavior: 'instant' });
  aplicado = window.scrollY;
  if (chegou) return parar();
  quadro = requestAnimationFrame(passo);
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
    // Passos miúdos vêm de touchpad, que já tem a inércia do sistema: o gesto que começa assim fica com o navegador.
    // Com a página já deslizando, eles entram no deslize; parar ali cortava o embalo de repente
    const miudo = Math.abs(delta) < 40;
    if (!quadro && (miudo || e.timeStamp - ultimoTouchpad < 300)) {
      ultimoTouchpad = e.timeStamp;
      return;
    }

    e.preventDefault();
    if (!quadro) {
      atual = alvo = aplicado = window.scrollY;
      velocidade = 0;
      antes = performance.now();
    } else if ((alvo - atual) * delta < 0) {
      // mudou de direção: larga o embalo e obedece logo, com uma freada curta em vez de um tranco
      alvo = atual;
      velocidade *= 0.35;
      forca = 0;
      ultimoClique = -Infinity;
    }
    // só a roda do mouse ganha embalo; o resto apenas desliza
    const intervalo = e.timeStamp - ultimoClique;
    menorPasso = Math.min(intervalo > 300 ? Infinity : menorPasso, Math.abs(delta));
    forca = embalo(forca, intervalo, !miudo && passoDeRoda(delta, menorPasso));
    ultimoClique = e.timeStamp;

    const fim = document.documentElement.scrollHeight - window.innerHeight;
    const longe = window.innerHeight * 3;
    alvo = Math.min(Math.max(alvo + distancia(delta, forca), atual - longe, 0), atual + longe, fim);
    if (!quadro) quadro = requestAnimationFrame(passo);
  },
  { passive: false },
);

window.addEventListener('keydown', parar);
window.addEventListener('pointerdown', parar);
