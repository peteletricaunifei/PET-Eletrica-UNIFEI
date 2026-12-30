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

// Ano das atividades em andamento, mostrado em Projetos e na página inicial.
// Troque ao começar um ano novo (passo a passo em COMO-ATUALIZAR.md).
export const ANO_ATIVIDADES = 2027;

export const CONTATO = {
  email: 'peteletrica@unifei.edu.br',
  sala: 'Sala do PET Elétrica',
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

// Pasta do Google Drive com listas e materiais (aparece na aba Materiais).
export const DRIVE_MATERIAIS = 'https://drive.google.com/drive/folders/1a9-_vPIEj488BPxFP_ZTxInWv3K5egez?usp=sharing';

// Convite do grupo de apoio no WhatsApp. O de 2026 saiu do ar; quando abrirem o grupo novo, cole o link entre as aspas.
// Vazio (''), o site avisa que o convite sai no Instagram; com o link, os botões aparecem sozinhos.
export const WHATSAPP_APOIO: string = '';

// ---------------------------------------------------------------------
// PROCESSO SELETIVO
// Quando sair um edital: mude "aberto" para true e preencha todos os campos.
// O aviso amarelo aparece sozinho no topo do site e muda conforme as datas:
//   antes de "inicio" → "Inscrições a partir de…"; até "fim" → "Inscrições abertas";
//   depois de "fim"   → "Seleção em andamento", sem o botão de inscrição.
// Confira também REGRAS_SELECAO, logo abaixo, com o edital novo.
// Quando sair o resultado final: volte "aberto" para false.
// ---------------------------------------------------------------------
export const PROCESSO_SELETIVO: {
  aberto: boolean;
  edital: string;
  inicio: string;
  fim: string;
  linkInscricao: string;
  arquivoEdital: string;
  vagas: string;
  datas: { nome: string; quando: string }[];
} = {
  aberto: false,
  edital: 'Edital PRG nº 228/2026',
  // primeiro e último dia de inscrição, no formato ano-mês-dia
  inicio: '2026-08-03',
  fim: '2026-08-11',
  linkInscricao: 'https://forms.gle/32ThzsiMknMUt4DU6',
  // o PDF fica em public/documentos/ e também entra em DOCUMENTOS, mais abaixo
  arquivoEdital: '/documentos/edital-prg-228-2026.pdf',
  vagas: '6 vagas (não bolsistas)',
  // cronograma do edital (opcional: deixe [] para não mostrar)
  datas: [
    { nome: 'Dinâmica e proposta de trabalho', quando: '13/08/2026' },
    { nome: 'Trainee', quando: '20/08 a 11/09/2026' },
    { nome: 'Resultado final', quando: '18/09/2026' },
  ],
};

// Regras mostradas na página do processo seletivo. A cada edital novo, confira uma por uma e só então
// troque "edital" aqui. Enquanto este nome for diferente do edital aberto, a página avisa o candidato
// de que as regras ainda são as do edital anterior.
export const REGRAS_SELECAO = {
  edital: 'Edital PRG nº 228/2026',
  mediaMinima: 6,
  horasSemanais: 20,
  bolsa: 'R$ 700',
  notaMinima: 6,
  // "peso" em %; os três somam 100. "elimina": a etapa tem nota mínima (true) ou só conta pontos (false)
  etapas: [
    {
      nome: 'Desempenho acadêmico',
      peso: 10,
      elimina: false,
      texto: 'Conta as reprovações do semestre anterior: nenhuma vale 10 pontos; uma, 7; duas, 4; três, 2; quatro ou mais, 0.',
    },
    {
      nome: 'Dinâmica e proposta de trabalho',
      peso: 20,
      elimina: true,
      texto: 'Em grupo, os candidatos propõem melhorias para as atividades do PET, ou atividades novas, e apresentam em até 15 minutos. Quem falta está eliminado.',
    },
    {
      nome: 'Trainee',
      peso: 70,
      elimina: true,
      texto: 'Durante cerca de três semanas, os candidatos passam uma semana em cada uma de três atividades do grupo, como se já fossem PETianos. Quem falta está eliminado.',
    },
  ],
};

// PDFs para baixar (página Documentos). Os arquivos ficam em public/documentos/; o mais novo vai primeiro.
// "descricao" diz o que há no arquivo; "nota" é um aviso opcional. O site mostra o tamanho sozinho.
// Atenção: a página Projetos liga sempre para o PRIMEIRO planejamento da lista.
type Documento = { titulo: string; arquivo: string; descricao?: string; nota?: string };

export const DOCUMENTOS: { id: string; titulo: string; link: { titulo: string; href: string }; arquivos: Documento[] }[] = [
  {
    id: 'planejamentos',
    titulo: 'Planejamentos',
    link: { titulo: 'Ver as atividades', href: '/projetos' },
    arquivos: [
      {
        titulo: 'Planejamento anual 2026',
        arquivo: '/documentos/planejamento-2026.pdf',
        descricao: 'As atividades do ano, com objetivos, carga horária e resultados esperados. 12 páginas.',
      },
    ],
  },
  {
    id: 'editais',
    titulo: 'Editais de seleção',
    link: { titulo: 'Como funciona a seleção', href: '/processo-seletivo' },
    arquivos: [
      {
        titulo: 'Edital PRG nº 228/2026',
        arquivo: '/documentos/edital-prg-228-2026.pdf',
        descricao: 'Vagas, requisitos, etapas, notas e cronograma da seleção. 7 páginas.',
        nota: 'Inscrições de 03 a 11/08/2026, já encerradas.',
      },
    ],
  },
];

// Menu principal (ordem em que aparece no topo).
// "filhos" vira um submenu. "gaveta": no rodapé, os filhos ficam recolhidos em "Mais páginas",
// menos os marcados com "noRodape", que aparecem à vista.
type Filho = { titulo: string; href: string; noRodape?: boolean };
export type ItemMenu = { titulo: string; href: string; gaveta?: boolean; filhos?: Filho[] };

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
    gaveta: true,
    filhos: [
      { titulo: 'Processo seletivo', href: '/processo-seletivo', noRodape: true },
      { titulo: 'Lab Virtual', href: '/lab-virtual', noRodape: true },
      { titulo: 'Documentos', href: '/documentos' },
      { titulo: 'Glossário', href: '/glossario' },
      { titulo: 'Contato', href: '/contato' },
    ],
  },
];

// Todas as páginas numa lista só (usada no rodapé). Contato fica no menu "Outros";
// o e-mail também está no rodapé.
export const PAGINAS = MENU.flatMap((i) => i.filhos ?? [i]);

// Nomes das três frentes
export const FRENTES = {
  ensino: { nome: 'Ensino' },
  pesquisa: { nome: 'Pesquisa' },
  extensao: { nome: 'Extensão' },
} as const;

export type Frente = keyof typeof FRENTES;
