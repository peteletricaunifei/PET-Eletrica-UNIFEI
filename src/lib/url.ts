// Monta links internos respeitando o "base" do astro.config.mjs.
export function url(caminho: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|#)/.test(caminho)) return caminho;
  return `${base}${caminho.startsWith('/') ? caminho : `/${caminho}`}`;
}

export function formatarData(data: Date, opcoes: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC', ...opcoes }).format(data);
}

export function iniciais(nome: string): string {
  const partes = nome.split(/\s+/).filter((p) => !/^(de|da|do|dos|das|e)$/i.test(p));
  return ((partes[0]?.[0] ?? '') + (partes.at(-1)?.[0] ?? '')).toUpperCase();
}
