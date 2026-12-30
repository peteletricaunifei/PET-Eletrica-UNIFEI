// Define o formato de cada tipo de conteúdo do site.
// Se um arquivo de conteúdo tiver um campo errado, o build avisa exatamente onde.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { linkValido } from './lib/link';
import { lista } from './lib/lista';

const frente = z.enum(['ensino', 'pesquisa', 'extensao']);

// foto sem descrição deixa de fora quem usa leitor de tela
const descreverFoto = [
  (d: { imagem?: unknown; imagemAlt?: string }) => !d.imagem || !!d.imagemAlt?.trim(),
  { path: ['imagemAlt'], message: 'Esta foto precisa de imagemAlt: descreva em uma frase o que aparece nela.' },
] as const;

// Projetos: um arquivo .md por projeto em src/content/projetos/
const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      // nome curto, para o caminho no alto da página (Início / Projetos / …)
      nomeCurto: z.string().optional(),
      resumo: z.string(),
      // quem de fora do grupo pode participar; aparece em texto ao lado da frente (ex.: "Aberto a alunos")
      aberto: z.string().optional(),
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
      // parte da foto que não pode ser cortada nos cartões, ex.: 50% 20% (meio, perto do alto)
      posicao: z.string().optional(),
      inscricao: z.string().url().optional(),
      // mostra o botão que leva à aba Materiais
      materiais: z.boolean().default(false),
      // mostra o botão do grupo de apoio no WhatsApp
      grupoWhatsapp: z.boolean().default(false),
      // projeto parecido, mostrado no fim da página: o nome do arquivo dele, sem .md
      vejaTambem: reference('projetos').optional(),
    }).refine(...descreverFoto),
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
    }).refine(...descreverFoto),
});

const membros = defineCollection({
  loader: lista('src/data/membros.yaml', { obrigatoria: true }),
  schema: z.object({
    nome: z.string(),
    curso: z.enum(['Engenharia Elétrica', 'Engenharia Eletrônica']),
    voluntario: z.boolean().default(false),
    entrada: z.coerce.date(),
    comissao: z.string().optional(),
    linkedin: z.string().url().optional(),
    lattes: z.string().url().optional(),
  }),
});

const tutores = defineCollection({
  loader: lista('src/data/tutores.yaml', { obrigatoria: true }),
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
  loader: lista('src/data/egressos.yaml'),
  schema: z.object({
    nome: z.string(),
    periodo: z.string().optional(),
    atuacao: z.string().optional(),
  }),
});

const linhaDoTempo = defineCollection({
  loader: lista('src/data/linha-do-tempo.yaml'),
  schema: z.object({
    ano: z.number(),
    mes: z.string().optional(),
    titulo: z.string(),
    texto: z.string(),
    tipo: z.enum(['fundacao', 'marco', 'projeto', 'programa']),
    link: z.object({ titulo: z.string(), href: z.string() }).optional(),
  }),
});

const eventos = defineCollection({
  loader: lista('src/data/eventos.yaml'),
  schema: z.object({
    nome: z.string(),
    nomeCompleto: z.string().optional(),
    // o que é, em poucas palavras, para a página inicial
    curta: z.string(),
    descricao: z.string(),
    quando: z.string().optional(),
    publico: z.string().optional(),
    // evento só para quem é do PET: vai para a parte "Do grupo"
    interno: z.boolean().default(false),
    ordem: z.number().default(99),
  }),
});

const materiais = defineCollection({
  loader: lista('src/data/materiais.yaml'),
  schema: z.object({
    disciplina: z.string(),
    descricao: z.string().optional(),
    ordem: z.number().default(99),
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

// páginas em que a foto aparece; nos projetos o site descobre sozinho
const paginas = z.array(z.object({ titulo: z.string(), href: z.string() }));

const creditos = defineCollection({
  loader: lista('src/data/creditos.yaml'),
  schema: z.union([
    // foto do próprio PET
    z.object({ arquivo: z.string(), descricao: z.string(), doPet: z.literal(true), usadaEm: paginas.default([]) }),
    // foto de banco de imagens: autor, licença e fonte são obrigatórios
    z.object({
      arquivo: z.string(),
      descricao: z.string(),
      doPet: z.literal(false).default(false),
      usadaEm: paginas.default([]),
      autor: z.string(),
      licenca: z.string(),
      licencaUrl: z.string().url(),
      fonte: z.string().url(),
    }),
  ]),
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
