// Código de um vídeo do YouTube, a partir do link. Serve para achar a miniatura em src/assets/videos/.
// Para uma playlist, informe em "capa" o código de um dos vídeos dela.
export function codigoDoVideo(url: string, capa?: string): string | null {
  let id = capa;
  if (!id && URL.canParse(url)) {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') id = u.pathname.slice(1);
    else if (/(^|\.)youtube\.com$/.test(u.hostname) && u.pathname === '/watch') id = u.searchParams.get('v') ?? undefined;
  }
  return id || null;
}
