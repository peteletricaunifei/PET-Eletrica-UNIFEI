// =====================================================================
// CONFIGURAÇÕES GERAIS DO SITE
// Edite os textos entre aspas. Não apague vírgulas nem chaves.
// =====================================================================

export const SITE = {
  nome: 'PET Elétrica UNIFEI',
  nomeCompleto: 'Programa de Educação Tutorial de Engenharia Elétrica da UNIFEI',
  descricao:
    'O primeiro grupo PET da UNIFEI. Desde 1992, alunos de Engenharia Elétrica e Eletrônica fazem ensino, pesquisa e extensão juntos, com orientação tutorial.',
  anoFundacao: 1992,
};

export const CONTATO = {
  email: 'peteletrica@unifei.edu.br',
  endereco: 'Instituto QMAP, térreo do bloco J4',
  cidade: 'UNIFEI, campus Itajubá, Itajubá-MG',
  redes: [
    { nome: 'Instagram', usuario: '@peteletricaunifei', url: 'https://www.instagram.com/peteletricaunifei/' },
    { nome: 'LinkedIn', usuario: 'PET Elétrica UNIFEI', url: 'https://br.linkedin.com/in/pet-eletrica-unifei-3b1037187' },
    { nome: 'YouTube', usuario: 'PET Elétrica UNIFEI', url: 'https://www.youtube.com/channel/UC5Fy4NlGFrNFvTqVKUNhrag' },
  ],
};

// Para onde vão as sugestões e avisos de problema do formulário no fim das páginas (serviço FormSubmit).
// Na primeira mensagem, o FormSubmit manda um e-mail de ativação para este endereço: alguém do PET precisa clicar.
export const ENVIO_SUGESTOES = `https://formsubmit.co/${CONTATO.email}`;

// Foto do canal do PET no YouTube (aba Materiais). Se o canal trocar de foto, copie o endereço novo aqui.
export const YOUTUBE_FOTO =
  'https://yt3.googleusercontent.com/ytc/AIdro_mennwaL03xhieK3D8f_1yZiJAhPTujaSgYpgQQBOJ9T-c=s176-c-k-c0x00ffffff-no-rj';

// Pasta do Google Drive com listas e materiais (aparece na aba Materiais).
export const DRIVE_MATERIAIS = 'https://drive.google.com/drive/folders/1a9-_vPIEj488BPxFP_ZTxInWv3K5egez?usp=sharing';

/** Convite do grupo de apoio no WhatsApp. O grupo é da turma de 2026: trocar quando abrirem o do ano seguinte. */
export const WHATSAPP_APOIO = 'https://chat.whatsapp.com/GUK16nC9YGBBwYfRjNZX4w';

// ---------------------------------------------------------------------
// PROCESSO SELETIVO
// Quando abrir um edital: mude "aberto" para true e preencha os campos.
// Um aviso aparece automaticamente na página inicial e no topo do site.
// Quando encerrar: volte "aberto" para false.
// ---------------------------------------------------------------------
export const PROCESSO_SELETIVO = {
  aberto: false,
  edital: 'Edital PRG nº 228/2026',
  inscricoes: '03 a 11/08/2026',
  linkInscricao: 'https://forms.gle/32ThzsiMknMUt4DU6',
  linkEdital: 'https://unifei.edu.br/',
  vagas: '6 vagas (não bolsistas)',
};

// PDFs para baixar (página Documentos). Os arquivos ficam em public/documentos/; o mais novo vai primeiro.
export const DOCUMENTOS = [
  {
    id: 'planejamentos',
    titulo: 'Planejamentos',
    arquivos: [{ titulo: 'Planejamento anual 2026', arquivo: '/documentos/planejamento-2026.pdf' }],
  },
  {
    id: 'editais',
    titulo: 'Editais de seleção',
    arquivos: [{ titulo: 'Edital PRG nº 228/2026', arquivo: '/documentos/edital-prg-228-2026.pdf' }],
  },
];

// Menu principal (ordem em que aparece no topo).
// "filhos" vira um submenu; o primeiro filho deve ser a própria página do grupo.
export type ItemMenu = { titulo: string; href: string; filhos?: { titulo: string; href: string }[] };

export const MENU: ItemMenu[] = [
  { titulo: 'Início', href: '/' },
  {
    titulo: 'Sobre',
    href: '/sobre',
    filhos: [
      { titulo: 'O PET Elétrica', href: '/sobre' },
      { titulo: 'História', href: '/historia' },
      { titulo: 'Membros', href: '/membros' },
    ],
  },
  { titulo: 'Projetos', href: '/projetos' },
  { titulo: 'Eventos', href: '/eventos' },
  { titulo: 'Materiais', href: '/materiais' },
  {
    titulo: 'Outros',
    href: '/processo-seletivo',
    filhos: [
      { titulo: 'Processo seletivo', href: '/processo-seletivo' },
      { titulo: 'Lab Virtual', href: '/lab-virtual' },
      { titulo: 'Documentos', href: '/documentos' },
      { titulo: 'Glossário', href: '/glossario' },
      { titulo: 'Contato', href: '/contato' },
    ],
  },
];

// Todas as páginas numa lista só (usada no rodapé). Contato aparece no menu só no celular
// (no computador, o e-mail já está na faixa do topo).
export const PAGINAS = MENU.flatMap((i) => i.filhos ?? [i]);

// Nomes das três frentes
export const FRENTES = {
  ensino: { nome: 'Ensino' },
  pesquisa: { nome: 'Pesquisa' },
  extensao: { nome: 'Extensão' },
} as const;

export type Frente = keyof typeof FRENTES;
