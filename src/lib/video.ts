// Capa (miniatura) de um vídeo do YouTube, a partir do link.
// Para uma playlist, informe em "capa" o código de um dos vídeos dela.
export function capaDoVideo(url: string, capa?: string): string | null {
  let id = capa;
  if (!id && URL.canParse(url)) {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') id = u.pathname.slice(1);
    else if (/(^|\.)youtube\.com$/.test(u.hostname) && u.pathname === '/watch') id = u.searchParams.get('v') ?? undefined;
  }
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}
