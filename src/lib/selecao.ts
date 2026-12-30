// Em que ponto está o processo seletivo, conforme as datas de PROCESSO_SELETIVO (src/config.ts).
// O site é montado uma vez e fica no ar: por isso a página refaz esta conta no navegador do visitante
// (ver Base.astro) e a faixa amarela muda sozinha quando o prazo vence.
export type EstadoSelecao = 'fechado' | 'breve' | 'inscricoes' | 'andamento';

/** Primeiro instante do dia "inicio" e último do dia "fim", no horário de Brasília. */
export const prazo = (inicio: string, fim: string): [number, number] => [
  Date.parse(`${inicio}T00:00:00-03:00`),
  Date.parse(`${fim}T23:59:59-03:00`),
];

export function estadoSelecao(ps: { aberto: boolean; inicio: string; fim: string }, agora = Date.now()): EstadoSelecao {
  if (!ps.aberto) return 'fechado';
  const [de, ate] = prazo(ps.inicio, ps.fim);
  if (Number.isNaN(de) || Number.isNaN(ate) || ate < de) {
    throw new Error(
      `As datas do processo seletivo em src/config.ts estão erradas: inicio "${ps.inicio}", fim "${ps.fim}". Escreva no formato 2027-08-03, com o fim depois do início.`,
    );
  }
  return agora < de ? 'breve' : agora <= ate ? 'inscricoes' : 'andamento';
}

/** "2026-08-03" → "03/08/2026" */
export const dataCurta = (d: string) => d.split('-').reverse().join('/');

/** "03 a 11/08/2026" quando é o mesmo mês; senão, as duas datas por extenso. */
export function periodo(inicio: string, fim: string): string {
  const mesmoMes = inicio.slice(0, 7) === fim.slice(0, 7);
  return `${mesmoMes ? inicio.slice(8) : dataCurta(inicio)} a ${dataCurta(fim)}`;
}
