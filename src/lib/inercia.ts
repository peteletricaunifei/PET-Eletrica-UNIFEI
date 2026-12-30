// Contas da rolagem suave (rolagem-suave.ts), separadas para poderem ser testadas.

/** Rapidez da resposta (por segundo): alta num clique isolado da roda, baixa no embalo. */
const FIRME = 9;
const SOLTA = 3.2;
/** Quanto cada clique rende a mais no embalo máximo (1 = o dobro). */
const GANHO = 1;

/**
 * Embalo de 0 a 1: sobe quando os cliques da roda vêm colados e some aos poucos quando a pessoa desacelera.
 * Nunca cai de uma vez: o último giro da roda costuma ser lento, e zerar ali freava a página de repente.
 * `intervalo` é o tempo, em ms, desde o clique anterior; `roda` é falso nos passos do touchpad.
 */
export function embalo(anterior: number, intervalo: number, roda = true) {
  const resto = anterior * Math.exp(-intervalo / 700);
  return roda && intervalo <= 140 ? Math.min(1, resto + 0.15) : resto;
}

/**
 * A roda do mouse anda em passos iguais (ou múltiplos deles); o touchpad, em valores variados.
 * Compara com o menor passo da sequência, porque o valor muda com a ampliação de tela do Windows.
 */
export function passoDeRoda(delta: number, menorPasso: number) {
  const vezes = Math.abs(delta) / menorPasso;
  return Math.abs(vezes - Math.round(vezes)) < 0.02;
}

export const distancia = (delta: number, forca: number) => delta * (1 + GANHO * forca);
export const resposta = (forca: number) => FIRME + (SOLTA - FIRME) * forca;

/**
 * Um passo da mola sem quique: a velocidade muda aos poucos, então a página acelera e freia sem trancos.
 * `dt` em segundos.
 */
export function mola(posicao: number, velocidade: number, alvo: number, rapidez: number, dt: number) {
  const falta = alvo - posicao;
  // perto do alvo e ainda rápida: freia mais forte em vez de passar do ponto
  const w = falta * velocidade > 0 ? Math.max(rapidez, velocidade / falta) : rapidez;
  const x = -falta;
  const e = Math.exp(-w * dt);
  const t = (velocidade + w * x) * dt;
  return { posicao: alvo + (x + t) * e, velocidade: (velocidade - w * t) * e };
}
