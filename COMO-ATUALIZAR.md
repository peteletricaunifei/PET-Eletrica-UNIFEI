# Como atualizar o site do PET Elétrica

Este guia é para quem cuida do site e **não precisa saber programar**. Quase tudo se resolve editando arquivos de texto pelo próprio GitHub, no navegador.

> Depois que você salvar uma alteração no GitHub, o site é publicado sozinho em cerca de 2 minutos. Se algo estiver errado num arquivo, a publicação para e o site antigo continua no ar. Nada quebra.

---

## Como editar um arquivo pelo GitHub

1. Entre no repositório do site no GitHub.
2. Navegue até o arquivo (por exemplo, `src/data/membros.yaml`).
3. Clique no ícone de **lápis** ("Edit this file").
4. Faça a alteração.
5. Clique em **Commit changes**, escreva uma frase curta dizendo o que mudou (ex.: "Adiciona novos membros") e confirme.
6. Acompanhe a publicação na aba **Actions**. Um ✅ verde indica que o site já foi publicado.

**Se aparecer um ❌ vermelho:** clique nele para ver o erro. Quase sempre é um espaço ou dois-pontos fora do lugar no arquivo que você editou. Nas listas de `src/data/` (membros, egressos, eventos…), a mensagem começa com "Erro em" e diz o arquivo e o que arrumar: a linha com problema, um `id` repetido ou um bloco sem `id`.

---

## Onde fica cada coisa

| Quero mudar… | Arquivo |
|---|---|
| E-mail, redes sociais, endereço | `src/config.ts` |
| **Abrir ou fechar o processo seletivo** | `src/config.ts` (parte `PROCESSO_SELETIVO`) |
| Membros ativos | `src/data/membros.yaml` |
| Egressos | `src/data/egressos.yaml` |
| Tutores | `src/data/tutores.yaml` |
| Linha do tempo (história) | `src/data/linha-do-tempo.yaml` |
| Eventos anuais (SEMEEL, InterPET…) | `src/data/eventos.yaml` |
| Materiais de estudo (vídeos e arquivos) | `src/data/materiais.yaml` |
| Créditos das fotos | `src/data/creditos.yaml` |
| Projetos | `src/content/projetos/` (um arquivo por projeto) |
| Notícias | `src/content/noticias/` (um arquivo por notícia; na página inicial, a mais recente fica em destaque e as duas anteriores aparecem abaixo dela) |
| Textos fixos das páginas (Sobre, Processo seletivo…) | `src/pages/` (peça ajuda na primeira vez) |

---

## Tarefas comuns

### Abrir o processo seletivo
Em `src/config.ts`, no bloco `PROCESSO_SELETIVO`:

```ts
aberto: true,
edital: 'Edital PRG nº 123/2027',
inicio: '2027-03-01',
fim: '2027-03-10',
linkInscricao: 'https://forms.gle/...',
arquivoEdital: '/documentos/edital-prg-123-2027.pdf',
vagas: '4 vagas (2 bolsistas e 2 não bolsistas)',
datas: [
  { nome: 'Dinâmica e proposta de trabalho', quando: '12/03/2027' },
  { nome: 'Resultado final', quando: '15/04/2027' },
],
```

- `inicio` e `fim` são o primeiro e o último dia de inscrição, no formato **ano-mês-dia**.
- `vagas` completa a frase "Edital tal, com …": comece pelo número.
- `datas` é o cronograma. Se não quiser mostrar, deixe `datas: []`.

Uma faixa amarela aparece em todas as páginas e **muda sozinha** com a data: antes do início diz quando as inscrições abrem; durante, até quando vão; depois do último dia, que a seleção está em andamento. Ninguém precisa publicar o site no dia em que o prazo vence.

**Confira as regras com o edital novo.** Logo abaixo, no bloco `REGRAS_SELECAO`, estão a média mínima, as horas por semana, o valor da bolsa e o peso e o texto de cada etapa. Compare um por um e, só depois de conferir tudo, troque o `edital` desse bloco pelo novo. Enquanto os dois nomes forem diferentes, a página avisa o candidato de que as regras são as do edital anterior.

Coloque também o PDF do edital no site (veja "Publicar um planejamento ou edital"). Quando sair o resultado final, volte para `aberto: false`.

### Adicionar um membro novo
Em `src/data/membros.yaml`, copie um bloco existente e cole no final:

```yaml
- id: nome-sobrenome
  nome: Nome Sobrenome
  curso: Engenharia Elétrica
  entrada: 2027-03-15
```

- O `id` é o nome em minúsculas, sem acentos, com hífens.
- O `curso` precisa ser exatamente `Engenharia Elétrica` ou `Engenharia Eletrônica`.
- Quem participa como voluntário ganha a linha `voluntario: true`.
- Também dá para acrescentar `comissao`, `linkedin` e `lattes`, uma linha para cada, com o mesmo recuo.
- **Respeite os dois espaços** no começo das linhas abaixo do `- id`.

### Quando alguém sai do grupo
1. Apague o bloco da pessoa em `membros.yaml`.
2. Adicione em `egressos.yaml`:

```yaml
- id: nome-sobrenome
  nome: Nome Sobrenome
  periodo: 2025 a 2027
```

### Publicar uma notícia
Crie um arquivo novo em `src/content/noticias/` (botão **Add file → Create new file**). Nome sugerido: `2027-03-semeel.md`.

```markdown
---
titulo: SEMEEL 2027 reúne mais de 300 alunos
data: 2027-03-20
resumo: Uma frase que aparece na lista de notícias.
---

O texto da notícia vai aqui. Pode ter vários parágrafos.

Use **negrito** com dois asteriscos e [links assim](https://exemplo.com).

## Um subtítulo

Para outra página do próprio site, use só o fim do endereço: [ArduEasy](/projetos/ardueasy).
```

- **Título ou resumo com dois-pontos:** ponha entre aspas simples, senão a publicação para. Ex.: `titulo: 'SEMEEL 2027: como foi'`.
- **O nome do arquivo vira o endereço da notícia.** Não mude depois de publicar, senão os links já enviados quebram.
- **Rascunho:** com `rascunho: true` no cabeçalho a notícia fica escondida. Para publicar, apague essa linha.
- Na página Eventos aparecem as quatro mais recentes; as outras ficam em "Notícias anteriores".

### Colocar uma foto numa notícia ou projeto
1. Envie a foto para a pasta `src/assets/fotos/` (**Add file → Upload files**). Fotos do celular podem ser enviadas direto: o site reduz o tamanho automaticamente.
2. No cabeçalho do arquivo da notícia ou do projeto, adicione:

```yaml
imagem: ../../assets/fotos/nome-da-foto.jpg
imagemAlt: Descrição do que aparece na foto, para quem não enxerga
```

Com `imagem`, o `imagemAlt` é obrigatório: sem ele a publicação para e a mensagem avisa.
Nos projetos, se a foto cortar o rosto de alguém no cartão, acrescente `posicao: 50% 20%` (o segundo número menor mostra mais o alto da foto).

⚠️ Só publique fotos de pessoas com autorização. Para menores de idade (como no ArduEasy), a autorização tem de ser dos responsáveis.

### Trocar as fotos provisórias por fotos do PET
Algumas fotos de projetos vêm do Wikimedia Commons (licença livre). Enquanto estiverem em uso, o site mostra o aviso "Foto ilustrativa". Para trocar uma:
1. Envie a foto nova para `src/assets/fotos/` com **o mesmo nome** do arquivo antigo (ex.: `rastreador-solar.jpg`), substituindo-o.
2. Em `src/data/creditos.yaml`, apague o bloco daquela foto na parte de banco de imagens e crie um na parte "Fotos do PET" (`id`, `arquivo`, `doPet: true` e `descricao`). O aviso some sozinho.
3. Se a foto mostrar outra coisa, ajuste o `imagemAlt` do projeto.

As fotos do topo das páginas são estas, também em `src/assets/fotos/`:

| Página | Arquivo |
|---|---|
| Início | `grupo-hall.jpg` |
| Sobre e Membros | `pet-auditorio.jpg` |
| Projetos | `bobina-tesla.jpg` |
| Eventos (e fim da História) | `arraia-2025.jpg` |

Na página inicial, no computador, a foto ocupa o lado direito, com o texto à esquerda; prefira fotos horizontais com o grupo no centro. Essas fotos ficam por trás de uma camada azul, então funcionam melhor fotos horizontais, com o assunto à direita.

### Publicar um planejamento ou edital
Coloque o PDF em `public/documentos/` (nome sem espaços nem acentos, ex.: `planejamento-2027.pdf`) e adicione uma linha em `DOCUMENTOS`, no arquivo `src/config.ts`, **acima das mais antigas**: Projetos sempre abre o primeiro planejamento da lista. A `descricao` diz em uma frase o que há no PDF. No edital, a `nota` aparece abaixo do título: escreva o período de inscrição e, quando ele acabar, acrescente que as inscrições estão encerradas. Antes de publicar, confira se o PDF não tem dados pessoais (CPF, telefone, e-mail particular, notas de alunos).

### Adicionar uma playlist em Materiais
1. Em `src/data/materiais.yaml`, copie um bloco e troque o título, o link da playlist e a `capa:`, que é o código de um vídeo dela (o que vem depois de `v=` no endereço do vídeo).
2. Salve a imagem desse vídeo (abra `https://i.ytimg.com/vi/CÓDIGO/maxresdefault.jpg`) e envie para `src/assets/videos/` com o código no nome, ex.: `XvuPUKhmHbg.jpg`. Sem ela, aparece um quadro azul.

### Listas e provas do Drive
O botão de Materiais abre a pasta geral do Drive. Para incluir ou trocar arquivos, mexa direto no Drive; o site não precisa mudar.

### Links para outros sites
Todo link para fora do site (Drive, YouTube, Instagram…) abre sozinho em uma nova aba. Escreva o link normalmente.

### Trocar o convite do grupo de apoio no WhatsApp
Em `src/config.ts`, cole o link em `WHATSAPP_APOIO`. Enquanto estiver vazio (`''`), o site diz que o convite sai no Instagram. Com o link, os botões aparecem sozinhos no Grupo de Estudos e em Materiais.

### Mudar um evento
Em `src/data/eventos.yaml`: `curta` é a frase da página inicial, `descricao` e `quando` aparecem na página Eventos, e `interno: true` põe o evento na parte "Só para PETianos".

### Acrescentar algo à história
Em `src/data/linha-do-tempo.yaml`. O campo `link` (opcional) leva a outra página: `link: { titulo: Projeto ArduEasy, href: /projetos/ardueasy }`. Trocas de tutor ficam em `tutores.yaml`.

### Sugestões e problemas enviados pelo site
Nas páginas do site, o botão com um balão de conversa, no canto da tela, abre o formulário; no Lab Virtual ele fica no fim da página. As mensagens chegam no e-mail do PET pelo serviço gratuito FormSubmit.

- **Ativação (uma vez para cada endereço do site):** depois de publicar, ou de mudar o endereço, envie uma mensagem de teste pelo próprio site. O FormSubmit manda um e-mail de ativação para o PET; alguém precisa abrir o mais recente e confirmar. Olhe também a caixa de spam. Antes disso, nenhuma mensagem é entregue. Quando um envio falha, o visitante vê só um aviso simples; o motivo aparece no console do navegador (tecla F12).
- **Trocar o destino:** altere `ENVIO_SUGESTOES` em `src/config.ts`. Na ativação o FormSubmit também informa um código que pode substituir o endereço de e-mail ali.

### Quando atualizar a página Privacidade
Se o site passar a receber ou mostrar algo novo (outro formulário, uma ferramenta de estatística, mais dados dos membros, um serviço de fora), mude também `src/pages/privacidade.astro` e a data no fim dela.

### Menu do site
Os itens do menu (nome e endereço) ficam em `src/config.ts`, na parte `MENU`. Um item com `filhos` vira submenu (como "Sobre ▾"). O rodapé lista essas mesmas páginas sozinho: `noRodape: true` deixa um item sempre à vista ali, e `gaveta: true` marca o grupo que fica em "Mais páginas".

### Regras visuais
O arquivo `DESIGN.md` descreve cores, fontes e componentes do site. Consulte antes de mudar o visual.

### Adicionar um projeto
Crie um arquivo em `src/content/projetos/`, copiando um existente como modelo. Campos do cabeçalho:

| Campo | O que é |
|---|---|
| `titulo` | Nome do projeto |
| `resumo` | Uma ou duas frases |
| `frentes` | `[ensino]`, `[pesquisa]`, `[extensao]` ou combinações, ex.: `[ensino, extensao]` |
| `situacao` | `andamento` ou `anterior` |
| `ano` | Último ano do projeto (aparece quando ele vira `anterior`) |
| `cargaHoraria` | Horas previstas (opcional) |
| `inicio` / `fim` | Datas no formato AAAA-MM-DD (opcional) |
| `ordem` | Posição na lista (1 aparece primeiro) |
| `destaque` | `true` para aparecer na página inicial (no máximo 4) |
| `inscricao` | Link de inscrição, se o projeto recebe participantes (opcional) |
| `nomeCurto` | Nome para o caminho no alto da página, quando o título é comprido (opcional) |
| `aberto` | Texto que diz quem pode participar, ex.: `Aberto a alunos` (opcional) |
| `materiais` | `true` mostra o botão "Ver materiais de estudo" (opcional) |
| `grupoWhatsapp` | `true` mostra o botão do grupo de apoio (opcional) |
| `vejaTambem` | Nome do arquivo de um projeto parecido, sem `.md`, ex.: `ardueasy` (opcional) |
| `imagem`, `imagemAlt`, `posicao` | Veja "Colocar uma foto numa notícia ou projeto" |

Quando um projeto do ano termina, mude `situacao: andamento` para `situacao: anterior`.

### Começar um ano novo
1. **Projetos que continuam:** não crie outro arquivo nem mude o nome do atual, senão os links para a página dele quebram. Ajuste só o que mudou no planejamento novo (`ano`, `cargaHoraria`, texto). Se quiser mostrar os meses na lista, preencha `inicio` e `fim`.
2. **Projetos que terminaram:** mude para `situacao: anterior` e confira se o `ano` é o último em que ele aconteceu.
3. **Projetos novos:** crie os arquivos (veja "Adicionar um projeto").
4. Em `src/config.ts`, troque o ano em `ANO_ATIVIDADES`. É ele que aparece em Projetos e na página inicial.
5. Coloque o PDF do planejamento novo (veja "Publicar um planejamento ou edital").
6. Troque o convite do WhatsApp (veja "Trocar o convite do grupo de apoio no WhatsApp").
7. Adicione um marco na linha do tempo, se houver algo importante.

---

## Para quem quiser testar no próprio computador (opcional)

Precisa do [Node.js](https://nodejs.org) (versão LTS) e do [Git](https://git-scm.com).

```bash
npm install
```

```bash
npm run dev
```

O site abre em `http://localhost:4321` e se atualiza sozinho a cada alteração. Para conferir se está tudo certo antes de publicar:

```bash
npm run build
```

---

## Publicação (feito uma vez)

1. Entrar no GitHub com a conta do PET.
2. O repositório do site é `peteletricaunifei/PET-Eletrica-UNIFEI` (público).
3. Em **Settings → Pages**, em "Source", escolher **GitHub Actions**.
4. Enviar os arquivos para a branch `main` com o Git (o `.gitignore` já separa o que não deve ir; não envie arrastando a pasta pelo navegador).
5. **Domínio da UNIFEI:** quando a DTI liberar (ex.: `peteletrica.unifei.edu.br`), criar o arquivo `public/CNAME` contendo só o domínio, colocar o mesmo endereço em `site` no `astro.config.mjs` e configurar o domínio em **Settings → Pages → Custom domain**.
