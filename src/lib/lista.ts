// Confere os arquivos de listas (src/data/*.yaml) antes de montar o site.
// O Astro só registra o erro e segue sem os dados; aqui a montagem para e diz o que arrumar.
import { readFile } from 'node:fs/promises';
import { file, type Loader } from 'astro/loaders';
import { conferirLista } from './conferir-lista.ts';

/** Como o file() do Astro, mas um arquivo com erro impede a publicação. */
export function lista(arquivo: string, opcoes: { obrigatoria?: boolean } = {}): Loader {
  const conferir = (texto: string) => conferirLista(texto, arquivo, opcoes);
  const base = file(arquivo, { parser: conferir });
  return {
    ...base,
    name: 'lista-conferida',
    load: async (contexto) => {
      conferir(await readFile(new URL(arquivo, contexto.config.root), 'utf8'));
      await base.load(contexto);
    },
  };
}
