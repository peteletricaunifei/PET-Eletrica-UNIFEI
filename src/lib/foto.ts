// Diz se uma foto é de banco de imagens, pela lista de src/data/creditos.yaml.
// Assim o aviso "Foto ilustrativa" some sozinho quando a foto é trocada por uma do PET.
import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';

/** Nome do arquivo de origem, sem a pasta nem o código que o Astro acrescenta. */
export const nomeDaFoto = (foto: ImageMetadata) => foto.src.split('/').pop()!.split('?')[0].split('.')[0];

const deBanco = new Set(
  (await getCollection('creditos', (c) => !c.data.doPet)).map((c) => c.data.arquivo.replace(/\.[^.]+$/, '')),
);

export const ehIlustrativa = (foto?: ImageMetadata) => !!foto && deBanco.has(nomeDaFoto(foto));
