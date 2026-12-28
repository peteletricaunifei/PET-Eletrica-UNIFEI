// Endereço aceito nos materiais: um link completo (https://...) ou um arquivo
// guardado em public/, escrito a partir da barra (/materiais/arquivo.pdf).
export function linkValido(valor: string): boolean {
  if (valor.startsWith('/')) return !valor.startsWith('//');
  return /^https?:\/\//.test(valor) && URL.canParse(valor);
}
