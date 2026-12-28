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

**Se aparecer um ❌ vermelho:** clique nele para ver o erro. Quase sempre é um espaço ou dois-pontos fora do lugar no arquivo que você editou. Compare com os blocos vizinhos.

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
| Materiais de estudo | `src/data/materiais.yaml` |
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
inscricoes: '01 a 10/03/2027',
linkInscricao: 'https://forms.gle/...',
linkEdital: 'https://unifei.edu.br/...',
vagas: '4 vagas (2 bolsistas e 2 não bolsistas)',
```

Uma faixa amarela de aviso aparece em todas as páginas. Quando a seleção terminar, volte para `aberto: false`.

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
```

Para deixar uma notícia escondida enquanto você escreve, adicione `rascunho: true` no cabeçalho.

### Colocar uma foto numa notícia ou projeto
1. Envie a foto para a pasta `src/assets/fotos/` (**Add file → Upload files**). Fotos do celular podem ser enviadas direto: o site reduz o tamanho automaticamente.
2. No cabeçalho do arquivo da notícia ou do projeto, adicione:

```yaml
imagem: ../../assets/fotos/nome-da-foto.jpg
imagemAlt: Descrição do que aparece na foto, para quem não enxerga
```

⚠️ Só publique fotos de pessoas com autorização. Para menores de idade (como no ArduEasy), a autorização tem de ser dos responsáveis.

### Trocar as fotos provisórias por fotos do PET
As fotos atuais vêm do Wikimedia Commons (licença livre) e estão listadas em `src/data/creditos.yaml`. Para trocar uma:
1. Envie a foto nova para `src/assets/fotos/` com **o mesmo nome** do arquivo antigo (ex.: `rastreador-solar.jpg`), substituindo-o.
2. Apague o bloco daquela foto em `src/data/creditos.yaml`.
3. Se a foto mostrar outra coisa, ajuste o `imagemAlt` do projeto.

A foto do topo da página inicial é `grupo-pet-2026.jpg` (no computador ela ocupa o lado direito, com o texto à esquerda; prefira fotos horizontais com o grupo no centro); a da página Sobre é `semana-profissao-tutor.jpg`; a de Eventos é `semana-profissao-petianos.jpg`. Essas fotos ficam por trás de uma camada azul, então funcionam melhor fotos horizontais, com o assunto à direita.

### Publicar um planejamento ou edital
Coloque o PDF em `public/documentos/` (nome sem espaços nem acentos, ex.: `planejamento-2027.pdf`) e adicione uma linha em `DOCUMENTOS`, no arquivo `src/config.ts`, acima das mais antigas. Antes de publicar, confira se o PDF não tem dados pessoais (CPF, telefone, e-mail particular, notas de alunos).

### Adicionar um vídeo em Materiais
Em `src/data/materiais.yaml`, copie um bloco de vídeo e troque o título e o link. A miniatura aparece sozinha. Em uma playlist, escreva também `capa:` com o código de um vídeo dela (o que vem depois de `v=` no endereço).

### Sugestões e problemas enviados pelo site
Nas páginas do site, o botão com um bug no canto da tela abre o formulário; no Lab Virtual ele fica no fim da página. As mensagens chegam no e-mail do PET pelo serviço gratuito FormSubmit.

- **Ativação (uma vez para cada endereço do site):** depois de publicar, ou de mudar o endereço, envie uma mensagem de teste pelo próprio site. O FormSubmit manda um e-mail de ativação para o PET; alguém precisa abrir o mais recente e confirmar. Olhe também a caixa de spam. Antes disso, nenhuma mensagem é entregue. Quando um envio falha, o visitante vê só um aviso simples; o motivo aparece no console do navegador (tecla F12).
- **Trocar o destino:** altere `ENVIO_SUGESTOES` em `src/config.ts`. Na ativação o FormSubmit também informa um código que pode substituir o endereço de e-mail ali.

### Menu do site
Os itens do menu (nome e endereço) ficam em `src/config.ts`, na parte `MENU`. Um item com `filhos` vira submenu (como "Sobre ▾"). O rodapé lista essas mesmas páginas sozinho.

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
| `ano` | Ano do projeto |
| `cargaHoraria` | Horas previstas (opcional) |
| `inicio` / `fim` | Datas no formato AAAA-MM-DD (opcional) |
| `ordem` | Posição na lista (1 aparece primeiro) |
| `destaque` | `true` para aparecer na página inicial (no máximo 4) |
| `inscricao` | Link de inscrição, se o projeto recebe participantes (opcional) |

Quando um projeto do ano termina, mude `situacao: andamento` para `situacao: anterior`.

### Começar um ano novo
1. Mude os projetos que terminaram para `situacao: anterior`.
2. Crie os arquivos dos projetos do novo planejamento.
3. Adicione um marco na linha do tempo, se houver algo importante.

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
