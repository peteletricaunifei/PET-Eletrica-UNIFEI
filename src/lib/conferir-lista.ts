import { parse, YAMLParseError } from 'yaml';

type Item = Record<string, unknown> & { id: string };

const AJUDA = 'O site antigo continua no ar. Corrija o arquivo e salve de novo; compare com os blocos vizinhos.';

/** Lê uma lista em YAML e devolve os itens. Se algo estiver errado, explica onde e como arrumar. */
export function conferirLista(texto: string, arquivo: string, { obrigatoria = false } = {}): Item[] {
  const erro = (motivo: string) => new Error(`Erro em ${arquivo}: ${motivo} ${AJUDA}`);

  let dados: unknown;
  try {
    dados = parse(texto);
  } catch (e) {
    const linha = e instanceof YAMLParseError ? e.linePos?.[0].line : undefined;
    throw erro(
      `${linha ? `perto da linha ${linha}, ` : ''}há um espaço, um hífen ou dois-pontos fora do lugar. ` +
        'O "- id:" começa no canto esquerdo, e as linhas abaixo dele começam com dois espaços.',
    );
  }

  if (dados == null) dados = [];
  if (!Array.isArray(dados)) throw erro('o arquivo precisa ser uma lista de blocos começando com "- id:".');
  if (obrigatoria && dados.length === 0) throw erro('a lista está vazia.');

  const vistos = new Set<string>();
  dados.forEach((item, i) => {
    const id = item?.id;
    if (id == null || id === '') {
      const nome = item?.nome ?? item?.titulo;
      throw erro(`o ${i + 1}º bloco${nome ? ` (${nome})` : ''} está sem "id".`);
    }
    if (vistos.has(String(id))) {
      throw erro(`o id "${id}" aparece em mais de um bloco. Cada bloco precisa de um id diferente.`);
    }
    vistos.add(String(id));
  });
  return dados as Item[];
}
