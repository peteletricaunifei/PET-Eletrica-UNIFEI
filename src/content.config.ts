// Define o formato de cada tipo de conteúdo do site.
// Se um arquivo de conteúdo tiver um campo errado, o build avisa exatamente onde.
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { linkValido } from './lib/link';

const frente = z.enum(['ensino', 'pesquisa', 'extensao']);

// Projetos: um arquivo .md por projeto em src/content/projetos/
const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      resumo: z.string(),
      frentes: z.array(frente).min(1),
      situacao: z.enum(['andamento', 'anterior']),
      ano: z.number(),
      cargaHoraria: z.number().optional(),
      inicio: z.coerce.date().optional(),
      fim: z.coerce.date().optional(),
      ordem: z.number().default(99),
      destaque: z.boolean().default(false),
      imagem: image().optional(),
      imagemAlt: z.string().optional(),
      inscricao: z.string().url().optional(),
      // mostra o botão que leva à aba Materiais
      materiais: z.boolean().default(false),
      // mostra o botão do grupo de apoio no WhatsApp
      grupoWhatsapp: z.boolean().default(false),
    }),
});

// Notícias: um arquivo .md por notícia em src/content/noticias/
const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      data: z.coerce.date(),
      resumo: z.string(),
      imagem: image().optional(),
      imagemAlt: z.string().optional(),
      rascunho: z.boolean().default(false),
    }),
});

const membros = defineCollection({
  loader: file('src/data/membros.yaml'),
  schema: z.object({
    nome: z.string(),
    curso: z.enum(['Engenharia Elétrica', 'Engenharia Eletrônica']),
    entrada: z.coerce.date(),
    comissao: z.string().optional(),
    linkedin: z.string().url().optional(),
    lattes: z.string().url().optional(),
  }),
});

const tutores = defineCollection({
  loader: file('src/data/tutores.yaml'),
  schema: z.object({
    nome: z.string(),
    ordem: z.number(),
    periodo: z.string(),
    atual: z.boolean().default(false),
    nota: z.string().optional(),
    email: z.string().email().optional(),
  }),
});

const egressos = defineCollection({
  loader: file('src/data/egressos.yaml'),
  schema: z.object({
    nome: z.string(),
    periodo: z.string().optional(),
    atuacao: z.string().optional(),
  }),
});

const linhaDoTempo = defineCollection({
  loader: file('src/data/linha-do-tempo.yaml'),
  schema: z.object({
    ano: z.number(),
    mes: z.string().optional(),
    titulo: z.string(),
    texto: z.string(),
    tipo: z.enum(['fundacao', 'tutoria', 'marco', 'projeto', 'programa']),
  }),
});

const eventos = defineCollection({
  loader: file('src/data/eventos.yaml'),
  schema: z.object({
    nome: z.string(),
    nomeCompleto: z.string().optional(),
    descricao: z.string(),
    quando: z.string().optional(),
    publico: z.string().optional(),
    ordem: z.number().default(99),
  }),
});

const materiais = defineCollection({
  loader: file('src/data/materiais.yaml'),
  schema: z.object({
    disciplina: z.string(),
    descricao: z.string().optional(),
    links: z.array(
      z.object({
        titulo: z.string(),
        url: z.string().refine(linkValido, 'Use um link https://... ou um arquivo /materiais/nome.pdf'),
        tipo: z.enum(['video', 'pdf', 'lista', 'outro']),
        // só para playlists: código de um vídeo dela, usado como miniatura
        capa: z.string().optional(),
      }),
    ),
  }),
});

const creditos = defineCollection({
  loader: file('src/data/creditos.yaml'),
  schema: z.object({
    arquivo: z.string(),
    descricao: z.string(),
    autor: z.string(),
    licenca: z.string(),
    licencaUrl: z.string().url(),
    fonte: z.string().url(),
  }),
});

export const collections = {
  creditos,
  projetos,
  noticias,
  membros,
  tutores,
  egressos,
  linhaDoTempo,
  eventos,
  materiais,
};
